/*
 * API VERSIONING (Graded Lab Task 3) — why the version lives in the URI
 * ---------------------------------------------------------------------
 * Clients (mobile apps, other teams' front ends) pin themselves to the exact
 * response shape they were built against. If /api/products later changes its
 * shape — a field renamed, `data` restructured, a value's type changed — every
 * old client breaks at once, with no way to migrate gradually.
 * Putting the version in the URI (/api/v1/products) lets the server run the
 * old and new shapes SIDE BY SIDE: existing clients keep calling v1 and keep
 * working, new clients opt into v2, and v1 is only retired once nobody uses
 * it. This API demonstrates exactly that: /api/v1 serves the original
 * { success, data } envelope, while /api/v2 adds an `apiVersion` field and a
 * derived `inStock` boolean to each product — a shape change that would have
 * been risky to ship in place, and is safe as a new version.
 */

// Lab 12: REST API Development and CRUD Operations — app entry point.
const express = require('express');

const app = express();
app.use(express.json());

// Task 3: versioned mount points (v1 is the full API from Activities 1-3).
app.use('/api/v1/products', require('./routes/products'));
app.use('/api/v1/auth', require('./routes/auth'));
// v2: read endpoints with the changed response shape (see header comment).
app.use('/api/v2/products', require('./routes/productsV2'));
app.use('/api/v2/auth', require('./routes/auth'));

// 404 handler (after all routes) — Activity 2.
app.use((req, res) => res.status(404).json({ success: false, error: 'Route not found' }));

// Centralized error handler (must have 4 parameters) — Activity 2.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

const PORT = process.env.PORT || 3012;
if (require.main === module) {
  app.listen(PORT, () => console.log(`Lab 12 API listening on http://localhost:${PORT}`));
}

module.exports = app;
