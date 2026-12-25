# Web Lab Terminal — Online Bookstore Management System

React + Node.js + Express.js + PostgreSQL + Sequelize ORM (50 marks, Q1–Q7).

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5173`
- Database: `lab_terminal` on local PostgreSQL (pgAdmin 4)

## Setup (step by step)

### 1. Database in pgAdmin 4
1. Open pgAdmin 4 and connect to your PostgreSQL server.
2. Right-click **Databases → Create → Database**, name it `lab_terminal`, Save.
3. Optional manual check: select `lab_terminal`, open **Query Tool**, paste `database.sql` from this folder and run it. Tables `customers`, `books`, `orders`, `order_items`, `reviews` are created and 11 books with cover images inserted.
4. The backend also creates tables automatically with Sequelize `sync()` and seeds data on start, so step 3 is only for showing/checking in viva.

Default connection used by backend:

```text
postgresql://postgres@localhost:5432/lab_terminal?connect_timeout=10
```

If your PostgreSQL `postgres` user has a password, create `backend/.env` (copy `backend/.env.example`) and set:

```text
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/lab_terminal
```

### 2. Backend (terminal 1)
```bash
cd "Web/Lab Terminal/backend"
npm install
npm start
```
Expected: `Bookstore backend running on http://localhost:5000` and seed message (1 admin + 3 customers, 11 books, sample orders, items and reviews — every table has records). To seed manually: `npm run seed`.

### 3. Frontend (terminal 2)
```bash
cd "Web/Lab Terminal/frontend"
npm install
npm run dev
```
Open `http://localhost:5173`.

## Test accounts (seeded)

| Role | Email | Password |
|---|---|---|
| Admin | admin@bookstore.com | admin123 |
| Customer | ali@example.com | customer123 |
| Customer | sara@example.com | customer123 |
| Customer | ahmed@example.com | customer123 |

Customers browse, search, use the cart, check out, track orders, write reviews and edit their profile. Only admin can add, update and delete books and move order status (Admin Desk). The Admin page opens with the Ledger dashboard: animated KPI counters, revenue bars for the last 12 days, orders-by-status donut, category sales, top selling books, recent orders, low-stock alerts and recent reviews — all aggregated from real database rows by `GET /api/admin/stats` (admin only). Sample orders are seeded across the last 12 days with mixed statuses so the graphs show movement.

## Thunder Client requests

Base URL: `http://localhost:5000`. For login-protected requests, first send the login request in Thunder Client so the session cookie is stored, then send the protected request in the same session.

| # | Method | URL | Body (JSON) | Expected |
|---|---|---|---|---|
| 1 | GET | `/` | — | 200 welcome message |
| 2 | GET | `/books` | — | 200 all books |
| 3 | GET | `/books/1` | — | 200 one book / 404 |
| 4 | GET | `/search?category=Programming` | — | 200 filtered books |
| 5 | POST | `/orders` | `{"customerId":2,"bookId":1,"quantity":2}` | 201 order created, stock reduced |
| 6 | POST | `/api/auth/register` | `{"name":"Test User","email":"test@example.com","password":"test123"}` | 201 |
| 7 | POST | `/api/auth/login` | `{"email":"admin@bookstore.com","password":"admin123"}` | 200 + session cookie |
| 8 | GET | `/api/auth/me` | — | 200 logged in user / 401 |
| 9 | POST | `/api/auth/logout` | — | 200 session destroyed |
| 10 | GET | `/api/books?search=Clean&category=Programming&page=1&limit=2` | — | 200 + pagination |
| 11 | GET | `/api/books/1` | — | 200 / 404 |
| 12 | POST | `/api/books` (admin login first) | `{"title":"New Book","author":"Author Name","category":"Programming","price":999,"stock":5}` | 201 / 403 if not admin |
| 13 | PUT | `/api/books/1` (admin) | `{"price":1300,"stock":20}` | 200 / 404 |
| 14 | DELETE | `/api/books/7` (admin) | — | 200 / 404 |
| 15 | POST | `/api/orders` (customer login first) | `{"bookId":2,"quantity":1}` | 201 |
| 16 | GET | `/api/orders` (customer) | — | 200 my orders with book details |
| 17 | GET | `/api/orders/all` (admin) | — | 200 all customer orders |
| 18 | GET | `/api/customers/2/orders` (admin) | — | 200 customer with orders (associations) |
| 19 | POST | `/api/orders/checkout` (customer) | `{"items":[{"bookId":1,"quantity":1},{"bookId":5,"quantity":2}]}` | 201 cart order with multiple items, stock reduced |
| 20 | GET | `/api/orders/1` (owner/admin) | — | 200 track one order / 403 other customer |
| 21 | PUT | `/api/orders/1/status` (admin) | `{"status":"Shipped"}` | 200 tracking status moved |
| 22 | GET | `/api/books/1/reviews` | — | 200 reviews + averageRating |
| 23 | POST | `/api/books/1/reviews` (customer) | `{"rating":5,"comment":"Great book"}` | 201 review saved |
| 24 | DELETE | `/api/books/1/reviews/1` (owner/admin) | — | 200 review deleted |
| 25 | GET | `/api/auth/profile` (logged in) | — | 200 profile + order/review counts |
| 26 | PUT | `/api/auth/profile` (logged in) | `{"name":"Ali Khan"}` | 200 name updated |
| 27 | GET | `/api/books?featured=true&sort=price-low` | — | 200 featured books sorted |
| 28 | GET | `/api/admin/stats` (admin login first) | — | 200 dashboard KPIs + chart data / 403 if not admin |

Login rate limit test: send login with a wrong password 6 times — the 6th reply is `429 Too many login attempts. Please retry after 10 minutes.`

## Question mapping

- **Q1 Express routes:** `backend/server.js` — `GET /`, `GET /books`, `GET /books/:id`, `GET /search?category=`, `POST /orders`, logging middleware `backend/middleware/logger.js` logs method + URL.
- **Q2 Auth/session:** login form `frontend/src/pages/Login.jsx`; verify from PostgreSQL + `express-session` in `backend/controllers/authController.js`; `isAuthenticated` and `isAdmin` in `backend/middleware/auth.js`; logout destroys session.
- **Q3 PostgreSQL/Sequelize:** models in `backend/models/` (Customer, Book, Order, OrderItem, Review), relationships in `backend/models/index.js`, validation for email/price/stock/rating, seed in `backend/seed.js` (3 customers + admin, 11 books with covers, sample orders/items/reviews), customer orders via associations in `orderController.myOrders`.
- **Q4 REST CRUD:** Router `backend/routes/bookRoutes.js`, separate controller `backend/controllers/bookController.js`, title search, category filter, pagination `page`/`limit`, consistent `{success, message, data}` JSON, status 200/201/400/404.
- **Q5 React components:** `Navbar`, `BookCard`, `BookList` (map), `SearchBar`, `OrderForm`, `Footer` in `frontend/src/components/`; props + `useState`.
- **Q6 Hooks/routing:** `useEffect` fetch + loading/error `useState` in Books page; routes `/`, `/books`, `/books/:id`, `/orders`; `useParams` in BookDetails; `useNavigate` after order in OrderForm; POST order with success/error message.
- **Q7 Security:** bcryptjs hash + `bcrypt.compare()`; Helmet; CORS only `http://localhost:5173`; login rate limit max 5 attempts / 10 minutes; Sequelize parameterized queries; input validation; XSS explanation below.

## Full workflow (website)

Landing page (book of the week, featured front table, category aisles, new arrivals, staff picks) → Browse Books (search, category filter, sort, pagination) → Book details (real cover image, description, average rating, reviews) → Add to Cart (cart persists in localStorage, quantity/remove) or Buy Now → Checkout (multi-item order saved in `orders` + `order_items`, stock decreases, free delivery Rs. 3,000+) → My Orders tracking timeline (Pending → Confirmed → Shipped → Delivered; admin moves status from Admin Desk and the timeline updates) → Write a review (1–5 stars + comment, saved in `reviews`) → Profile (own info, order/review counts, edit name, recent orders). Frontend uses Tailwind CSS with solid colours and a warm paper/pine/brass bookstore theme, responsive grid/flex at phone and laptop widths.

## Security notes (viva)

- **Password hashing:** bcryptjs stores only the hash in PostgreSQL. Hashing is one-way, it is not encryption; login compares with `bcrypt.compare()`.
- **Rate limit / max limit:** failed logins are limited to **5 attempts in 10 minutes**, then `429` and retry after 10 minutes. To increase the maximum limit, change `MAX_LOGIN_ATTEMPTS` in `backend/config/security.js` (one place, clearly commented) and restart the backend.
- **SQL injection:** Sequelize methods (`findAll`, `findByPk`, `create`, `where`) build parameterized queries, so user input is sent as values, never joined into SQL text.
- **XSS:** input validation rejects wrong types/ranges before saving, and React escapes values when rendering them as text, so a book title containing `<script>` is displayed as plain text instead of running. Safe output handling means never inserting user input as raw HTML (`dangerouslySetInnerHTML` is not used anywhere).
- **401 vs 403:** 401 = not logged in, 403 = logged in but not admin.
- **Session:** server stores session data, browser only holds the `connect.sid` cookie (httpOnly). Logout destroys the session on the server.
- **Helmet/CORS:** Helmet sets secure HTTP headers; CORS allows only `http://localhost:5173` with credentials, other origins are blocked.

## Viva main points

1. Flow: React (5173) → Fetch API with session cookie → Express (5000) → Sequelize → PostgreSQL `lab_terminal`. Order placed on frontend saves in `orders` + `order_items`, stock decreases, and the same order shows on My Orders page and in pgAdmin.
2. Relationships: Customer 1—many Order, Order 1—many OrderItem, Book 1—many OrderItem. `include` joins through associations.
3. Middleware runs before routes: logger, Helmet, CORS, session, `isAuthenticated`, `isAdmin`, rate limiter.
4. Status codes: 200 OK, 201 created, 400 bad input, 401 not logged in, 403 not admin, 404 not found, 429 too many login attempts.
5. React: props pass data down, `useState` holds changing values, `useEffect` fetches after render, stable `key={book.id}` in map, controlled forms, `useParams` reads URL id, `useNavigate` redirects after order.
6. Pagination: `limit` + `offset = (page - 1) * limit`, response carries `totalPages`.
7. Cart is frontend state saved in localStorage; checkout sends all items in one request and the backend creates one order with many order_items inside a transaction, so stock never goes negative.
8. Tracking: order `status` is one column; admin updates it (Pending → Confirmed → Shipped → Delivered) and the customer timeline reads the same value.
9. Reviews: Review belongs to Customer and Book; average rating is calculated from the reviews table.

## Troubleshooting

- Backend fails to start: PostgreSQL service must be running and database `lab_terminal` must exist; check password in `backend/.env` if your `postgres` user has one.
- Login works but orders say "Please log in first": backend and frontend must be exactly `localhost:5000` and `localhost:5173` so the session cookie is accepted.
- Port busy: change `PORT` in `backend/.env` and `API` in `frontend/src/api.js` together.
