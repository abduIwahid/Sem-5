# Web Lab 12 — Product Management Frontend

Open `public/index.html` in a browser, or run a local server from this folder:

```bash
npx serve public
```

Features: product list, search, category filter, sorting, inventory summary,
add/edit/delete products, stock status badges, duplicate-SKU check, and
localStorage persistence. Seed products are included so the page is not empty
on first run. To connect a backend later, replace the localStorage functions
in `public/app.js` with `fetch()` calls to the product API.
