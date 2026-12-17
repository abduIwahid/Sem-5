# Web Lab 12 — Product Management (REST API + Frontend)

Express + PostgreSQL REST API with a product-management frontend served
by the same server. Create/update/delete are protected with JWT login.

## Run

1. Create the table and sample data: run `schema.sql` in PostgreSQL.
2. Copy `.env.example` to `.env` and fill in your database details
   (`DATABASE_URL` or the `DB_*` variables both work).
3. Install and start:

```bash
npm install
npm start
```

4. Open http://localhost:3000 — the frontend loads products from the API.
   API check: http://localhost:3000/api/products

## Login

Click **Login** on the frontend. Default credentials are
`admin` / `admin123` (change with `ADMIN_USERNAME` / `ADMIN_PASSWORD`
in `.env`). The JWT is signed with `JWT_SECRET` from `.env` and expires
after 1 hour. Viewing products is public; adding, editing and deleting
require a valid token.

## API

| Method | Route | Auth | Purpose |
|---|---|---|---|
| GET | `/api/products` | No | List products (`?search=` and `?category=` filters) |
| GET | `/api/products/:id` | No | Get one product |
| POST | `/api/products` | JWT | Create a product (201) |
| PUT | `/api/products/:id` | JWT | Update a product |
| DELETE | `/api/products/:id` | JWT | Delete a product |
| POST | `/api/login` | No | Get a JWT token |
| GET | `/health/db` | No | Database connection check |

Product fields: `name`, `sku`, `category`, `price`, `stock`, `description`.
Validation: required fields, price >= 0, stock a whole number >= 0 (400 on
invalid input, 404 when a product does not exist, 401 without a token).


## Project structure (Lab 12 manual)

```
product-management/
├── controllers/
│   └── productController.js
├── middleware/
│   ├── validateProduct.js
│   └── requireAuth.js
├── routes/
│   └── productRoutes.js
├── public/            (Daraz/Amazon-style frontend)
├── .env.example
├── .gitignore
├── db.js
├── schema.sql
├── seed-products.sql
├── package.json
└── server.js
```

Validation (Activity 7): empty name/category, non-positive price, or
negative/non-integer stock returns HTTP 400 before the controller runs.
