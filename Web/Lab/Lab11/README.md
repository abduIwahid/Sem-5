# Lab 11: Database Connectivity through ORM/ODM

**Course:** CSC336 Web Technologies — Lab 11
**Student:** Abdul Wahid (FA24-BAI-024), BS Artificial Intelligence, COMSATS University Islamabad, Attock Campus

An Express application connected to MongoDB through **Mongoose** (the ODM),
following the manual's solved activities: connect with an environment
variable, define schemas with validation, perform CRUD through Model
methods, use filtering/sorting/pagination, reference another collection
with `populate`, and seed the database with a standalone script.

## Project structure

```
Lab11/
  server.js          Express app: connects via MONGO_URI, mounts the routes
  models/
    Product.js       Task 1 - Product schema with validation
    Order.js         Task 2 - Order schema referencing Product
  routes/
    products.js      Task 1 - full Product CRUD (+ filtering/pagination)
    orders.js        Task 2 - Order routes, GET /orders/:id uses populate
  seed.js            Task 3 - standalone seed script
  verify.js          test harness (boots an in-memory MongoDB, see VERIFY.md)
  .env.example       sample environment file
```

## How to run

1. Install dependencies:

   ```bash
   npm install
   ```

2. Make sure MongoDB is running locally (default), or set a connection
   string (for example a MongoDB Atlas URI) in the environment:

   ```bash
   export MONGO_URI=mongodb://127.0.0.1:27017/lab11db   # this is the default
   ```

   A `.env` file with the same variable also works (see `.env.example`);
   never commit real credentials.

3. Seed the database (Task 3):

   ```bash
   npm run seed        # or: node seed.js
   ```

4. Start the server:

   ```bash
   npm start           # node server.js, listens on PORT (default 3000)
   ```

## Endpoints

### Products (Task 1)

| Method | Route            | Description                                   |
|--------|------------------|-----------------------------------------------|
| POST   | `/products`      | Create a product (201, or 400 on invalid data) |
| GET    | `/products`      | List products; supports `?category=`, `?minPrice=`, `?page=`, `?limit=`; sorted by price descending |
| GET    | `/products/:id`  | Get one product (404 if not found)            |
| PUT    | `/products/:id`  | Update a product (validators run on update)   |
| DELETE | `/products/:id`  | Delete a product (404 if not found)           |

Example:

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Wireless Mouse","price":2499,"category":"Electronics","stock":40}'

curl "http://localhost:3000/products?category=Electronics&minPrice=5000&page=1&limit=2"
```

### Orders (Task 2)

| Method | Route          | Description                                             |
|--------|----------------|---------------------------------------------------------|
| POST   | `/orders`      | Create an order: `{ "product": "<product _id>", "quantity": 2, "customer": "Name" }` |
| GET    | `/orders`      | List orders with products populated                     |
| GET    | `/orders/:id`  | Get one order with `.populate('product')` — the response contains the full product document, not just its ObjectId |

## What each task demonstrates

- **Task 1 — Product catalogue model.** A Mongoose schema
  (`name`, `price`, `category`, `stock`, plus a `createdAt` default) with
  schema-level validation: `price >= 0` and `stock >= 0`, each with a custom
  error message, following Activity 3's validation style. Full CRUD routes
  are implemented with Model methods (`create`, `find`, `findById`,
  `findByIdAndUpdate`, `findByIdAndDelete`) exactly as in Activity 2, and
  the list route adds Activity 3's filtering, sorting and pagination
  (`skip`/`limit` with a `{ page, limit, total, results }` response).
- **Task 2 — Referencing another collection.** The `Order` schema stores
  only a `mongoose.Schema.Types.ObjectId` in its `product` field, with
  `ref: 'Product'`. `GET /orders/:id` calls `.populate('product')`, so the
  order is returned together with the complete referenced product document.
- **Task 3 — Seed script.** `seed.js` is a standalone program: it connects
  to the database, deletes all existing `Product` documents, inserts 10
  sample products, prints a summary count, and closes the connection.

## Verification

`VERIFY.md` records a full run against a real MongoDB (provided by
`mongodb-memory-server`, since no system `mongod` is installed): the seed
script, every CRUD route, the populate route, filtering/pagination, two
validation failures, and the 404 cases. Reproduce it with:

```bash
npm run verify      # node verify.js
```
