# Lab 09 — Request/Response Handling on Server Side (Express.js)

CSC336 Web Technologies — Lab 09 solutions (activities + graded lab tasks).
Each file is a small standalone Express app.

## Run

```bash
npm install
node activity1-basic-express.js     # or any other file below
```

Every app listens on http://localhost:3000 — run one at a time.

## Activities

| File | What it does |
|---|---|
| `activity1-basic-express.js` | Basic Express app: GET `/`, `/about`, `/contact` |
| `activity2-json-html-404.js` | HTML from one route, JSON from `/search`, catch-all 404 |
| `activity3-params-query-middleware.js` | `req.params`, `req.query`, request-logging middleware, POST `/submit` form handling |
| `activity4-router-rest.js` | Router-level middleware plus a first in-memory REST route set for `/users` |
| `activity5-registration.js` | Registration form (`Register.html`) served by Express, submitted with GET to `/sending` |

## Graded lab tasks

| File | Task |
|---|---|
| `task1-blog.js` | **Lab Task 1** — Small blog: `/` lists posts, `/post/:id` shows one post, `/contact` has a feedback form |
| `task2-products-crud.js` | **Lab Task 2** — CRUD REST API for products: GET/POST/PUT/DELETE on `/products` and `/products/:id` |
| `task3-search.js` | **Lab Task 3** — `GET /search?term=&category=` filters a product array, returns JSON matches or a "none found" message |
| `task4-navigation.js` | **Lab Task 4** — Home, About and Services routes returning HTML with a shared navigation menu |
| `task5-registration-get-post.js` | **Lab Task 5** — Registration form submitted first via GET (query string), then via POST (`express.urlencoded` middleware) |
