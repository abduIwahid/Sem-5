// API v2 product controller — demonstrates WHY versioning exists (Task 3).
// v2 changes the response SHAPE: products gain a derived `inStock` boolean and
// the envelope carries an explicit `apiVersion` field. Old v1 clients keep
// working untouched because v1 is served side-by-side under /api/v1.
const v1 = require('./productController');
const store = require('../../data/store');

function withV2Shape(product) {
  return { ...product, inStock: product.stock > 0 };
}

exports.getAll = (req, res) => {
  // Reuse the v1 filtering/pagination logic by capturing its JSON payload.
  const fakeRes = {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.payload = payload; return this; },
  };
  v1.getAll(req, fakeRes);
  const payload = fakeRes.payload;
  res.status(fakeRes.statusCode).json({
    success: true,
    apiVersion: 2,
    data: payload.data.map(withV2Shape),
    meta: payload.meta,
  });
};

exports.getOne = (req, res) => {
  const product = store.products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ success: false, error: 'Product not found' });
  res.status(200).json({ success: true, apiVersion: 2, data: withV2Shape(product) });
};
