# Lab 10 - Verification Evidence

Verified on Node v24.22.1 / npm 10.9.4. Each app was installed with
`npm install`, started with `node server.js` (port 3000), and exercised
with `curl` using cookie jars (`-c`/`-b`) so session behaviour is proven
across separate requests. All servers were stopped after testing.

## Task 1 - Session-Based Shopping Cart (task1-cart/)

```
Fresh session:  GET /cart            -> "Your Cart (0 item(s))", cart is empty
POST /cart/add  item=Laptop          -> 302 redirect to /cart
POST /cart/add  item=Mouse           -> 302
GET /cart (same jar)                 -> "Your Cart (2 item(s))": Laptop, Mouse   [persists across requests]
GET /cart (new cookie jar)           -> "Your Cart (0 item(s))", cart is empty   [fresh session starts empty]
POST /cart/clear                     -> 302; GET /cart -> 0 items                [clear works, session kept]
Re-add Keyboard, then GET /logout    -> 302 (session destroyed)
GET /cart after destroy              -> "Your Cart (0 item(s))", cart is empty   [cart resets after destroy]
```

## Task 2 - Role-Based Middleware (task2-roles/)

```
GET /admin/reports (no login)        -> 302 redirect to /login.html
POST /login guest/guest              -> 302 to /dashboard; dashboard: "Welcome, guest! Your role is guest"
GET /admin/reports as guest          -> HTTP 403, "403 Forbidden: admin role required."
POST /login admin/1234               -> 302 to /dashboard; dashboard: "Welcome, admin! Your role is admin"
GET /admin/reports as admin          -> HTTP 200, Admin Reports page content returned
POST /login admin/wrong              -> "Invalid credentials."
GET /logout, then /admin/reports     -> 302 redirect to /login.html              [logout clears access]
GET /dashboard after logout          -> 302 redirect to /login.html
```

## Task 3 - Rate-Limiting Middleware (task3-ratelimit/)

```
7 rapid requests to GET /search?q=node:
  requests 1-5 -> HTTP 200
  requests 6-7 -> HTTP 429
429 body: "429 Too Many Requests: limit is 5 requests per 10 seconds. Please wait and try again."
GET / (not rate limited) while /search is blocked -> HTTP 200
After waiting 11s (window expired): GET /search?q=node -> HTTP 200,
  "Search results for "node": [result 1, result 2, result 3]"
```

Result: all three graded tasks behave exactly as specified in the manual.
