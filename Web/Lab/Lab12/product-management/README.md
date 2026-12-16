# Web Lab 12 — Product Management (REST API + Frontend)

Express + PostgreSQL REST API with a product-management frontend served
by the same server.

## Run

1. Create the table and sample data: run `schema.sql` in PostgreSQL.
2. Copy `.env.example` to `.env` and fill in your database details.
3. Install and start:

```bash
npm install
npm start
```

4. Open http://localhost:3000 — the frontend loads products from the API.
   API check: http://localhost:3000/api/products

## API

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/products` | List all products |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |
| GET | `/health/db` | Database connection check |

Product fields: `name`, `sku`, `category`, `price`, `stock`, `description`.
