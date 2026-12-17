// Product controller — Activity 1 (full CRUD, consistent envelope)
// extended with Task 1 (search, filter, pagination).
const store = require('../../data/store');

// Task 1: GET /api/v1/products?search=&category=&page=&limit=
// - search:   case-insensitive substring match on the product name
// - category: case-insensitive exact match on the category
// - page/limit: 1-based pagination; a `meta` object reports totals.
exports.getAll = (req, res) => {
  const { search = '', category = '' } = req.query;
  let page = parseInt(req.query.page, 10) || 1;
  let limit = parseInt(req.query.limit, 10) || 10;
  if (page < 1) page = 1;
  if (limit < 1) limit = 10;
  if (limit > 100) limit = 100;

  let results = store.products;
  if (search) {
    const needle = String(search).toLowerCase();
    results = results.filter((p) => p.name.toLowerCase().includes(needle));
  }
  if (category) {
    const wanted = String(category).toLowerCase();
    results = results.filter((p) => p.category.toLowerCase() === wanted);
  }

  const total = results.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const data = results.slice(start, start + limit);

  res.status(200).json({
    success: true,
    data,
    meta: {
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  });
};

exports.getOne = (req, res) => {
  const product = store.products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ success: false, error: 'Product not found' });
  res.status(200).json({ success: true, data: product });
};

exports.create = (req, res) => {
  const { name, category, price, stock } = req.body || {};
  if (!name || !category || price === undefined) {
    return res.status(400).json({ success: false, error: 'name, category and price are required' });
  }
  if (typeof price !== 'number' || price < 0) {
    return res.status(400).json({ success: false, error: 'price must be a non-negative number' });
  }
  const product = {
    id: store.allocProductId(),
    name,
    category,
    price,
    stock: typeof stock === 'number' ? stock : 0,
  };
  store.products.push(product);
  res.status(201).json({ success: true, data: product });
};

exports.update = (req, res) => {
  const idx = store.products.findIndex((p) => p.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ success: false, error: 'Product not found' });
  const { name, category, price, stock } = req.body || {};
  const current = store.products[idx];
  const updated = {
    ...current,
    ...(name !== undefined && { name }),
    ...(category !== undefined && { category }),
    ...(price !== undefined && { price }),
    ...(stock !== undefined && { stock }),
  };
  store.products[idx] = updated;
  res.status(200).json({ success: true, data: updated });
};

exports.remove = (req, res) => {
  const idx = store.products.findIndex((p) => p.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ success: false, error: 'Product not found' });
  store.products.splice(idx, 1);
  res.status(200).json({ success: true, data: {} });
};
