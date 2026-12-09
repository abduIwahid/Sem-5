# Lab 10: Working with Sessions and Middleware (CSC336 - Web Technologies)

Express.js apps for the three graded lab tasks of Lab 10. Each task is a
self-contained app in its own folder. All apps run on **port 3000**, so run
only one at a time.

## Setup (same for every task)

```bash
cd task1-cart        # or task2-roles / task3-ratelimit
npm install
node server.js
```

Then open http://localhost:3000 in a browser.

## Task 1 - Session-based Shopping Cart (`task1-cart/`)

Dependencies: `express`, `express-session`

- The cart is an array of item names stored in `req.session.cart`
  (server-side; the browser only holds the session-id cookie).
- Routes:
  - `POST /cart/add` - adds the submitted item name to the cart.
  - `GET /cart` - lists the items in the current session's cart.
  - `POST /cart/clear` - empties the cart (session kept).
  - `GET /logout` - destroys the session, so the cart resets with it.
- Home page: `public/index.html` (add-item form).
- Demonstrates: the cart persists across requests within one session, a
  brand-new session starts with an empty cart, and destroying the session
  clears the cart.

## Task 2 - Role-Based Middleware (`task2-roles/`)

Dependencies: `express`, `express-session`

Extends Activity 2 (login/logout with `express-session`):

- On login, `req.session.user` stores an object `{ username, role }`
  where role is `admin` or `guest`.
- `requireLogin` middleware blocks protected pages when nobody is
  logged in (redirects to the login page).
- `requireAdmin` middleware additionally checks the role: a `guest`
  session receives **403 Forbidden**.
- Protected route: `GET /admin/reports` (admins only).
- Login page: `public/login.html`.

Demo credentials:

| Username | Password | Role  |
|----------|----------|-------|
| admin    | 1234     | admin |
| guest    | guest    | guest |

## Task 3 - Simple Rate-Limiting Middleware (`task3-ratelimit/`)

Dependencies: `express` only - the limiter is hand-written, no package.

- Custom middleware counts requests per IP address in an in-memory map
  of timestamps (sliding window).
- Limit: **5 requests within 10 seconds** per IP. Exceeding it returns
  **429 Too Many Requests**.
- The limiter is applied **only** to `GET /search`; other routes
  (e.g. `/`) are not limited.
- Home page: `public/index.html` (search form).

See `VERIFY.md` for the curl-based verification evidence for all three tasks.
