# Lab 12 — VERIFY.md

All evidence below was captured live with curl against the app in this folder
(`PORT=3012 node index.js`, Node v24) on 2026-12-09. Every check passed.

What was verified, in order:

1. Full CRUD: list (200), get one (200), create (201), update (200), delete (200, admin — step "TASK2 DELETE admin token").
2. Consistent response shapes: success is always `{ "success": true, "data": ... }`; failures are `{ "success": false, "error": "..." }` (400, 401, 403, 404 cases below).
3. 404 handling: missing product returns `Product not found`; unknown route returns `Route not found` (central 404 handler).
4. **Task 1** — search / filter / pagination: `search=watch` matched 1 product; `category=Books` returned the 3 books with `meta.total = 3`; `page=2&limit=5` returned items 6–10 with `meta { total: 13, page: 2, limit: 5, totalPages: 3, hasNextPage: true, hasPrevPage: true }`; combined `category=Electronics&page=1&limit=2` returned `meta.total = 5`.
5. **Task 2** — role-protected delete: no token → 401; `staff` token → 403 `Forbidden: admin role required`; `admin` token → 200, and the product is then gone (404).
6. **Task 3** — both API versions respond: `/api/v1/products` returns the original envelope; `/api/v2/products` adds `apiVersion: 2` and a derived `inStock` field per product (the v2 shape change), and `/api/v2/auth/login` works (HTTP 200).

## Raw curl output

```
=== 1. GET all products (v1) ===
{"success":true,"data":[{"id":1,"name":"Wireless Mouse","category":"Electronics","price":2499,"stock":40},{"id":2,"name":"Mechanical Keyboard","category":"Electronics","price":7499,"stock":25},{"id":3,"name":"USB-C Hub","category":"Electronics","price":3999,"stock":60},{"id":4,"name":"Noise-Cancelling Headphones","category":"Electronics","price":12999,"stock":15},{"id":5,"name":"Cotton T-Shirt","category":"Clothing","price":1499,"stock":120},{"id":6,"name":"Denim Jacket","category":"Clothing","price":4999,"stock":30},{"id":7,"name":"Running Shoes","category":"Clothing","price":8999,"stock":45}
=== 2. GET one product ===
{"success":true,"data":{"id":1,"name":"Wireless Mouse","category":"Electronics","price":2499,"stock":40}} [HTTP 200]
=== 3. GET missing product 404 ===
{"success":false,"error":"Product not found"} [HTTP 404]
=== 4. POST create ===
{"success":true,"data":{"id":13,"name":"Smart Watch","category":"Electronics","price":15999,"stock":22}} [HTTP 201]
=== 5. POST invalid (missing price) 400 ===
{"success":false,"error":"name, category and price are required"} [HTTP 400]
=== 6. PUT update id=13 ===
{"success":true,"data":{"id":13,"name":"Smart Watch","category":"Electronics","price":13999,"stock":22}} [HTTP 200]
=== 7. Unknown route 404 ===
{"success":false,"error":"Route not found"} [HTTP 404]
=== TASK1 search=watch ===
{"success":true,"data":[{"id":13,"name":"Smart Watch","category":"Electronics","price":13999,"stock":22}],"meta":{"total":1,"page":1,"limit":10,"totalPages":1,"hasNextPage":false,"hasPrevPage":false}}
=== TASK1 category=Books ===
{"success":true,"data":[{"id":8,"name":"JavaScript: The Good Parts","category":"Books","price":1999,"stock":20},{"id":9,"name":"Clean Code","category":"Books","price":2999,"stock":18},{"id":10,"name":"Design Patterns","category":"Books","price":3499,"stock":12}],"meta":{"total":3,"page":1,"limit":10,"totalPages":1,"hasNextPage":false,"hasPrevPage":false}}
=== TASK1 pagination page=2 limit=5 ===
{"success":true,"data":[{"id":6,"name":"Denim Jacket","category":"Clothing","price":4999,"stock":30},{"id":7,"name":"Running Shoes","category":"Clothing","price":8999,"stock":45},{"id":8,"name":"JavaScript: The Good Parts","category":"Books","price":1999,"stock":20},{"id":9,"name":"Clean Code","category":"Books","price":2999,"stock":18},{"id":10,"name":"Design Patterns","category":"Books","price":3499,"stock":12}],"meta":{"total":13,"page":2,"limit":5,"totalPages":3,"hasNextPage":true,"hasPrevPage":true}}
=== TASK1 combined category=Electronics&page=1&limit=2 ===
{"success":true,"data":[{"id":1,"name":"Wireless Mouse","category":"Electronics","price":2499,"stock":40},{"id":2,"name":"Mechanical Keyboard","category":"Electronics","price":7499,"stock":25}],"meta":{"total":5,"page":1,"limit":2,"totalPages":3,"hasNextPage":true,"hasPrevPage":false}}
=== 8. Login wrong password 401 ===
{"success":false,"error":"Invalid credentials"} [HTTP 401]
=== TASK2 DELETE no token 401 ===
{"success":false,"error":"No token provided"} [HTTP 401]
=== TASK2 DELETE staff token 403 ===
{"success":false,"error":"Forbidden: admin role required"} [HTTP 403]
=== TASK2 DELETE admin token 200 ===
{"success":true,"data":{}} [HTTP 200]
=== TASK2 product 12 now gone 404 ===
{"success":false,"error":"Product not found"} [HTTP 404]
=== TASK3 v1 list shape ===
{"success":true,"data":[{"id":1,"name":"Wireless Mouse","category":"Electronics","price":2499,"stock":40}],"meta":{"total":12,"page":1,"limit":1,"totalPages":12,"hasNextPage":true,"hasPrevPage":false}}
=== TASK3 v2 list shape ===
{"success":true,"apiVersion":2,"data":[{"id":1,"name":"Wireless Mouse","category":"Electronics","price":2499,"stock":40,"inStock":true}],"meta":{"total":12,"page":1,"limit":1,"totalPages":12,"hasNextPage":true,"hasPrevPage":false}}
=== TASK3 v2 getOne ===
{"success":true,"apiVersion":2,"data":{"id":2,"name":"Mechanical Keyboard","category":"Electronics","price":7499,"stock":25,"inStock":true}}
=== TASK3 v2 auth login works ===
HTTP 200
```
