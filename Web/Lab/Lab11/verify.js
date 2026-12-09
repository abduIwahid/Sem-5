// Verification harness (not part of the graded lab itself).
// Boots a REAL MongoDB via mongodb-memory-server, runs the standalone
// seed.js against it as a child process, starts the Express app, and
// exercises every route with HTTP requests, printing PASS/FAIL evidence.
const { execFile } = require('child_process');
const { promisify } = require('util');
const execFileAsync = promisify(execFile);

const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

let failures = 0;
function check(label, ok, detail) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? '  ->  ' + detail : ''}`);
  if (!ok) failures++;
}

async function main() {
  console.log('Starting in-memory MongoDB (mongodb-memory-server)...');
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri('lab11db');
  console.log('MongoDB URI:', uri);

  // 1) Run the Task 3 seed script exactly as a student would: node seed.js
  console.log('\n--- Task 3: node seed.js ---');
  const seedOut = await execFileAsync('node', ['seed.js'], {
    cwd: __dirname,
    env: { ...process.env, MONGO_URI: uri }
  });
  console.log(seedOut.stdout.trim());
  check('seed.js exits cleanly and reports 10 products', seedOut.stdout.includes('now contains 10'));

  // 2) Start the app against the same database
  await mongoose.connect(uri);
  const app = require('./server');
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  console.log('\nApp listening at', base);

  const req = async (method, path, body) => {
    const res = await fetch(base + path, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    });
    const text = await res.text();
    let json;
    try { json = JSON.parse(text); } catch { json = text; }
    console.log(`\n$ ${method} ${path} -> HTTP ${res.status}`);
    console.log(JSON.stringify(json, null, 2).slice(0, 900));
    return { status: res.status, json };
  };

  // 3) Task 1 CRUD
  console.log('\n--- Task 1: Product CRUD ---');
  let r = await req('GET', '/products');
  check('GET /products lists seeded products', r.status === 200 && r.json.total === 10, `total=${r.json.total}`);

  r = await req('POST', '/products', { name: 'Webcam HD', price: 6499, category: 'Electronics', stock: 30 });
  check('POST /products creates (201)', r.status === 201 && !!r.json._id);
  const newId = r.json._id;

  r = await req('GET', `/products/${newId}`);
  check('GET /products/:id returns the created product', r.status === 200 && r.json.name === 'Webcam HD');

  r = await req('PUT', `/products/${newId}`, { price: 5999, stock: 28 });
  check('PUT /products/:id updates price/stock', r.status === 200 && r.json.price === 5999 && r.json.stock === 28);

  r = await req('GET', '/products?category=Electronics&minPrice=5000&page=1&limit=2');
  check(
    'GET /products filtering + pagination (Activity 3 pattern)',
    r.status === 200 && r.json.page === 1 && r.json.limit === 2 && r.json.results.length === 2 &&
      r.json.results.every((p) => p.category === 'Electronics' && p.price >= 5000),
    `total=${r.json.total}`
  );

  // Validation failure: negative price must be a 400 error, not a crash
  console.log('\n--- Validation failure ---');
  r = await req('POST', '/products', { name: 'Bad Product', price: -50, category: 'Electronics', stock: 5 });
  check('POST /products with price < 0 returns 400 with error message', r.status === 400 && /Price cannot be negative/.test(r.json.error || ''), r.json.error);

  r = await req('POST', '/products', { name: 'Bad Stock', price: 100, category: 'Home', stock: -3 });
  check('POST /products with stock < 0 returns 400', r.status === 400 && /Stock cannot be negative/.test(r.json.error || ''), r.json.error);

  // 4) Task 2 referencing + populate
  console.log('\n--- Task 2: Order referencing Product + populate ---');
  const list = await (await fetch(base + '/products?limit=1')).json();
  const productId = list.results[0]._id;
  const productName = list.results[0].name;

  r = await req('POST', '/orders', { product: productId, quantity: 2, customer: 'Abdul Wahid' });
  check('POST /orders creates order storing product ObjectId', r.status === 201 && r.json.product === productId);
  const orderId = r.json._id;

  r = await req('GET', `/orders/${orderId}`);
  check(
    'GET /orders/:id populates the full product document',
    r.status === 200 && typeof r.json.product === 'object' && r.json.product._id === productId && r.json.product.name === productName,
    `product.name=${r.json.product && r.json.product.name}`
  );

  // 5) Delete + 404 behaviour
  console.log('\n--- Delete + 404 ---');
  r = await req('DELETE', `/products/${newId}`);
  check('DELETE /products/:id deletes', r.status === 200 && r.json.message === 'Deleted successfully');

  r = await req('GET', `/products/${newId}`);
  check('GET deleted product returns 404', r.status === 404);

  r = await req('DELETE', '/products/64b64c2f4f4f4f4f4f4f4f4f');
  check('DELETE unknown id returns 404', r.status === 404);

  server.close();
  await mongoose.disconnect();
  await mongod.stop();

  console.log(`\n==== RESULT: ${failures === 0 ? 'ALL CHECKS PASSED' : failures + ' CHECK(S) FAILED'} ====`);
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error('VERIFY CRASHED:', err);
  process.exit(1);
});
