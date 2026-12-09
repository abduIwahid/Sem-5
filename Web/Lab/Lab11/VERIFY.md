# Lab 11 Verification Evidence

**Date:** 2026-12-09 (Asia/Karachi)  
**Environment:** Node v24.22.1, npm 10.9.4, Express 4, Mongoose 8.  
**MongoDB provided by:** `mongodb-memory-server` (no system `mongod` installed) — it downloads and runs a real MongoDB binary in-memory; the app, models and seed script connect to it through the normal `MONGO_URI` connection string, with no mocks. The seed was executed as a standalone child process (`node seed.js`) exactly as in Task 3, then the Express app was started against the same database and every route was exercised over HTTP by `verify.js` (`npm run verify`).

**Result: ALL CHECKS PASSED (12/12)** — seed, full Product CRUD, filtering + pagination, populate of the referenced Product in an Order, two validation failures returning HTTP 400 (no crash), and both 404 cases.

## Full run transcript

```
Starting in-memory MongoDB (mongodb-memory-server)...
MongoDB URI: mongodb://127.0.0.1:37553/lab11db

--- Task 3: node seed.js ---
MongoDB connected
Deleted 0 existing product(s)
Inserted 10 sample products
Summary: Product collection now contains 10 document(s)
Connection closed
PASS  seed.js exits cleanly and reports 10 products

App listening at http://127.0.0.1:46455

--- Task 1: Product CRUD ---

$ GET /products -> HTTP 200
{
  "page": 1,
  "limit": 10,
  "total": 10,
  "results": [
    {
      "_id": "6b192d55d8d5aaba1fc17d4d",
      "name": "Mechanical Keyboard",
      "price": 7499,
      "category": "Electronics",
      "stock": 25,
      "createdAt": "2026-12-09T10:28:37.500Z",
      "__v": 0
    },
    {
      "_id": "6b192d55d8d5aaba1fc17d54",
      "name": "Bluetooth Speaker",
      "price": 5999,
      "category": "Electronics",
      "stock": 15,
      "createdAt": "2026-12-09T10:28:37.502Z",
      "__v": 0
    },
    {
      "_id": "6b192d55d8d5aaba1fc17d53",
      "name": "Backpack",
      "price": 5499,
      "category": "Accessories",
      "stock": 20,
      "createdAt": "2026-12-09T10:28:37.501Z",
      "__v": 0
    },
    {
      "_id": "6b192d55d8d5aaba1fc17d4e",
      "name": "USB-C Hub",
      "price": 3999,
      "category": "Electronics",
      "stock": 60,
      "createdAt": "2026-12-
PASS  GET /products lists seeded products  ->  total=10

$ POST /products -> HTTP 201
{
  "name": "Webcam HD",
  "price": 6499,
  "category": "Electronics",
  "stock": 30,
  "_id": "6b192d550003a40fca198dba",
  "createdAt": "2026-12-09T10:28:37.893Z",
  "__v": 0
}
PASS  POST /products creates (201)

$ GET /products/6b192d550003a40fca198dba -> HTTP 200
{
  "_id": "6b192d550003a40fca198dba",
  "name": "Webcam HD",
  "price": 6499,
  "category": "Electronics",
  "stock": 30,
  "createdAt": "2026-12-09T10:28:37.893Z",
  "__v": 0
}
PASS  GET /products/:id returns the created product

$ PUT /products/6b192d550003a40fca198dba -> HTTP 200
{
  "_id": "6b192d550003a40fca198dba",
  "name": "Webcam HD",
  "price": 5999,
  "category": "Electronics",
  "stock": 28,
  "createdAt": "2026-12-09T10:28:37.893Z",
  "__v": 0
}
PASS  PUT /products/:id updates price/stock

$ GET /products?category=Electronics&minPrice=5000&page=1&limit=2 -> HTTP 200
{
  "page": 1,
  "limit": 2,
  "total": 3,
  "results": [
    {
      "_id": "6b192d55d8d5aaba1fc17d4d",
      "name": "Mechanical Keyboard",
      "price": 7499,
      "category": "Electronics",
      "stock": 25,
      "createdAt": "2026-12-09T10:28:37.500Z",
      "__v": 0
    },
    {
      "_id": "6b192d55d8d5aaba1fc17d54",
      "name": "Bluetooth Speaker",
      "price": 5999,
      "category": "Electronics",
      "stock": 15,
      "createdAt": "2026-12-09T10:28:37.502Z",
      "__v": 0
    }
  ]
}
PASS  GET /products filtering + pagination (Activity 3 pattern)  ->  total=3

--- Validation failure ---

$ POST /products -> HTTP 400
{
  "error": "Product validation failed: price: Price cannot be negative"
}
PASS  POST /products with price < 0 returns 400 with error message  ->  Product validation failed: price: Price cannot be negative

$ POST /products -> HTTP 400
{
  "error": "Product validation failed: stock: Stock cannot be negative"
}
PASS  POST /products with stock < 0 returns 400  ->  Product validation failed: stock: Stock cannot be negative

--- Task 2: Order referencing Product + populate ---

$ POST /orders -> HTTP 201
{
  "product": "6b192d55d8d5aaba1fc17d4d",
  "quantity": 2,
  "customer": "Abdul Wahid",
  "_id": "6b192d550003a40fca198dc4",
  "orderedAt": "2026-12-09T10:28:37.968Z",
  "__v": 0
}
PASS  POST /orders creates order storing product ObjectId

$ GET /orders/6b192d550003a40fca198dc4 -> HTTP 200
{
  "_id": "6b192d550003a40fca198dc4",
  "product": {
    "_id": "6b192d55d8d5aaba1fc17d4d",
    "name": "Mechanical Keyboard",
    "price": 7499,
    "category": "Electronics",
    "stock": 25,
    "createdAt": "2026-12-09T10:28:37.500Z",
    "__v": 0
  },
  "quantity": 2,
  "customer": "Abdul Wahid",
  "orderedAt": "2026-12-09T10:28:37.968Z",
  "__v": 0
}
PASS  GET /orders/:id populates the full product document  ->  product.name=Mechanical Keyboard

--- Delete + 404 ---

$ DELETE /products/6b192d550003a40fca198dba -> HTTP 200
{
  "message": "Deleted successfully"
}
PASS  DELETE /products/:id deletes

$ GET /products/6b192d550003a40fca198dba -> HTTP 404
{
  "error": "Not found"
}
PASS  GET deleted product returns 404

$ DELETE /products/64b64c2f4f4f4f4f4f4f4f4f -> HTTP 404
{
  "error": "Not found"
}
PASS  DELETE unknown id returns 404

==== RESULT: ALL CHECKS PASSED ====
```
