# Lab 14 - Using Hooks, Routing and REST API Integration in React

CSC336 Web Technologies - COMSATS University Islamabad, Attock Campus
Student: Abdul Wahid (FA24-BAI-024), BS Artificial Intelligence

A Vite + React app (plain JSX) with React Router, continuing the products
theme from Lab 13. It covers the solved activities of Lab 14 and all three
graded lab tasks. A small local Express API is included so the app runs
fully standalone.

## How to run

You need **two terminals** - start the API server first, then the app.

Terminal 1 - API server (from this folder):

```bash
npm install
npm run server        # or: node server.js
```

This starts the products REST API on http://localhost:3000
(endpoints under `/api/products`).

Terminal 2 - React app:

```bash
npm run dev
```

Then open the URL Vite prints (default http://localhost:5173).

Other scripts: `npm run build` (production build), `npm run preview`
(serve the production build; the API proxy below also applies).

### How the app reaches the API

The React code fetches **relative** URLs such as `/api/products`
(see `src/api.js`). `vite.config.js` configures a dev/preview **proxy**
that forwards `/api` to `http://localhost:3000`, where `server.js` runs.
The Express server also has CORS enabled, so it can be called directly
from other origins if needed.

### The API (server.js)

In-memory products REST API with the manual's response shape
(`{ success, data }` / `{ success: false, error }`):

| Method | Endpoint            | Purpose          |
| ------ | ------------------- | ---------------- |
| GET    | /api/products       | List products    |
| GET    | /api/products/:id   | One product      |
| POST   | /api/products       | Create product   |
| PUT    | /api/products/:id   | Update product   |
| DELETE | /api/products/:id   | Delete product   |

Data resets whenever the server restarts.

## What the solved activities show

- **Activity 1 - Fetch with loading/error states:** `ProductList` fetches
  in `useEffect` and shows loading, error and success states.
- **Activity 2 - Route parameters:** `/products/:id` uses `useParams` to
  fetch and display a single product; list items link to their detail page.
- **Activity 3 - Create form with navigation:** `AddProduct` POSTs the new
  product and uses `useNavigate` to return to the list on success.

## Graded lab tasks

- **Task 1 - Edit and delete from the UI:** on `ProductDetail`, **Edit**
  loads the product into a controlled form and PUTs the changes;
  **Delete** calls the DELETE endpoint and navigates back to `/products`
  on success.
- **Task 2 - Not-found route:** a catch-all `<Route path="*">` renders a
  friendly 404 page (`NotFound`) with a link back to Home for any
  unmatched URL.
- **Task 3 - Loading/error UX polish:** the reusable `Status` component
  (`src/components/Status.jsx`) accepts a `state` prop (`'loading'`,
  `'error'`, or an info message) with consistent styling, and is reused in
  `ProductList`, `ProductDetail` and `AddProduct`.

## File map

```
server.js                   Express API server (in-memory products CRUD)
index.html                  Page shell with the #root div
vite.config.js              Vite config + /api proxy to localhost:3000
src/
  main.jsx                  Mounts <App /> inside <BrowserRouter>
  App.jsx                   Shared layout (nav + footer) and all routes
  api.js                    Fetch helpers for the products API
  index.css                 App styling, including Status styles
  components/
    Status.jsx              Task 3 - reusable loading/error/info display
  pages/
    Home.jsx                Landing page (/)
    ProductList.jsx         Activity 1 - /products
    ProductDetail.jsx       Activity 2 + Task 1 - /products/:id, edit/delete
    AddProduct.jsx          Activity 3 - /products/new, create form
    NotFound.jsx            Task 2 - catch-all 404 page
```
