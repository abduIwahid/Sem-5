# Lab 12: REST API Development and CRUD Operations

CSC336 Web Technologies — Abdul Wahid (FA24-BAI-024), BS AI, COMSATS Attock.

A modular Express REST API following the lab manual's pattern: router/controller
layout, a consistent `{ success, data }` / `{ success, error }` response envelope,
correct HTTP status codes, a 404 handler, a centralized error handler, and JWT
authentication. The manual's Activities 1–3 build on a Mongoose model; here the
same shapes are kept in an in-memory store (`data/store.js`) so the lab runs
anywhere without a MongoDB server.

## How to run

```bash
npm install
npm start          # node index.js  (node server.js is equivalent)
```

Server: `http://localhost:3012` (override with `PORT`). Optional env var:
`JWT_SECRET` (a development default is built in).

## Demo users (seeded, passwords stored as bcrypt hashes)

| Username | Password   | Role  |
|----------|------------|-------|
| admin    | admin123   | admin |
| staff    | staff123   | staff |

Token flow: `POST /api/v1/auth/login` with `{ "username", "password" }` returns
`{ success: true, data: { token } }`. Send the token as
`Authorization: Bearer <token>` on protected requests. Tokens expire after 1 hour
and carry the user's `id`, `username` and `role`.

## Endpoints

### API v1 (full API)

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/api/v1/products` | – | List products. Supports Task 1 query params: `?search=`, `?category=`, `?page=`, `?limit=`; response adds a `meta` object (`total`, `page`, `limit`, `totalPages`, `hasNextPage`, `hasPrevPage`) |
| GET | `/api/v1/products/:id` | – | One product; 404 if missing |
| POST | `/api/v1/products` | – | Create (201); 400 if `name`/`category`/`price` missing or invalid |
| PUT | `/api/v1/products/:id` | – | Update; 404 if missing |
| DELETE | `/api/v1/products/:id` | Bearer + **admin** | Delete. 401 without a valid token; **403 for role `staff`** (Task 2); 200 for `admin` |
| POST | `/api/v1/auth/register` | – | Register a user (password bcrypt-hashed; role defaults to `staff`) |
| POST | `/api/v1/auth/login` | – | Login; returns a JWT (401 on bad credentials) |

Any other route returns `404 { success: false, error: "Route not found" }`.

### API v2 (Task 3 — versioning demonstration)

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v2/products` | Same filtering/pagination as v1, but the envelope adds `apiVersion: 2` and every product gains a derived `inStock` boolean |
| GET | `/api/v2/products/:id` | Same v2 shape for one product |
| POST | `/api/v2/auth/login` / `/register` | Same auth routes, also mounted under v2 |

The comment block at the top of `index.js` explains why URI versioning helps:
old clients keep using the v1 shape while new clients opt into v2, so a response
shape change never breaks existing consumers.

## Graded tasks implemented

1. **Search, filter and pagination** — `controllers/productController.js` (`getAll`):
   `search` (case-insensitive name substring), `category` (case-insensitive exact
   match), `page`/`limit` pagination, `meta` object in the response.
2. **Role-protected delete** — `middleware/requireAuth.js` exports `requireAuth`
   plus `requireAdmin`; the DELETE route chains both, so `staff` tokens get 403
   and only `admin` tokens can delete.
3. **API versioning** — routes mounted under `/api/v1/...`, with `/api/v2/...`
   served side by side to demonstrate a shape change; rationale in the `index.js`
   header comment.

## Structure

```
index.js                 app entry; versioning comment block; mounts, 404, error handler
server.js                equivalent entry alias
routes/products.js       v1 product routes (DELETE = requireAuth + requireAdmin)
routes/productsV2.js     v2 read routes
routes/auth.js           register / login routes
controllers/productController.js    CRUD + Task 1 query handling
controllers/productControllerV2.js  v2 response shape
controllers/authController.js       register / login, JWT issuing
middleware/requireAuth.js           JWT verify + requireAdmin
data/store.js                       in-memory products + seeded users (bcrypt hashes)
```

See `VERIFY.md` for curl evidence of every behaviour above.
