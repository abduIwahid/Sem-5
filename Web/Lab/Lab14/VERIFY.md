# Lab 14 - Verification

Date: 2026-12-09. Environment: Node v24.22.1, npm 10.9.4, Vite 5, React 18,
react-router-dom 6, Express 4.

## Production build

`npm install` (140 packages) followed by `npm run build` - **succeeded, no
errors**. Output: `dist/index.html` plus bundled JS (171.41 kB, gzip 55.57 kB)
and CSS (2.49 kB).

## API server check

`node server.js` started on port 3000; `GET /api/products` returned
`{ success: true, data: [...5 seed products...] }`, and the same response
was received through the Vite preview proxy at
`http://localhost:4174/api/products`, confirming the proxy wiring.

## Browser verification (Playwright, Chromium headless)

The Express API ran on port 3000 and the production build was served with
`vite preview` on port 4174 (with the /api proxy). 17 Lab 14 checks passed:

- Activity 1: product list loads from the API - the loading state resolves
  to the 5 real seed products (e.g. "Wireless Headphones").
- Activity 2: clicking a product navigates to `/products/1` and the detail
  page shows the product name and "PKR 4999".
- Activity 3: creating "Playwright Mouse" (PKR 1999) on `/products/new`
  navigates back to `/products`, where the list grows to 6 with the new
  product present.
- Task 1 (edit): on the detail page, Edit loads the controlled form;
  saving the name "Playwright Mouse Pro" and price 2499 updates the
  displayed detail (verified heading and "PKR 2499").
- Task 1 (delete): Delete calls the API and navigates back to `/products`;
  the product is gone and the list is back to 5.
- Task 2: visiting `/some/unknown/url` renders the 404 page
  ("404 - Page Not Found") with a link back to Home.
- Task 3 / error state: visiting `/products/9999` shows the Status error
  component with "Product not found."
- Console errors: a supplementary Playwright run over the normal flows
  (list, detail, create, 404 page, home) reported **zero** console errors.
  In the main run the only console entry was the browser's network log of
  the deliberate 404 response for the invalid-id test above, which is the
  expected trigger for the error state, not an app fault.
