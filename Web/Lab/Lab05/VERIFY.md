# Lab 05 — Verification Summary

Method: every page served locally (`python3 -m http.server`) and loaded in headless
Chromium via Playwright at desktop width **1280px** and mobile width **390px**, with
console errors, page errors and horizontal overflow
(`documentElement.scrollWidth > window.innerWidth`) collected on every load.

## CDN caveat — and how full verification was still achieved

The sandbox Chromium cannot reach external CDNs directly (requests fail with
`ERR_TUNNEL_CONNECTION_FAILED`). The deliverable pages keep the manual's exact CDN links
unchanged. For verification, the identical official files (Bootstrap 5.3.3 CSS/JS from
jsDelivr, Tailwind Play CDN script) were downloaded with curl and served to the test
browser via Playwright route interception, and picsum.photos images were fulfilled with a
placeholder PNG. So all results below are with the **real frameworks running**, not
fallbacks. On a normal connection the pages load the same files from the CDNs directly.

A first pass without interception confirmed the expected failure mode (framework classes
inert) and that the pages' own vanilla JS still ran; the intercepted pass below is the
authoritative one.

## Results (with real Bootstrap 5.3.3 + Tailwind Play CDN)

### task1-layout-comparison.html — zero console/page errors, no overflow at either width
- Bootstrap: `.row` computes to `display: flex`; at 1280px all 3 columns share one row
  (3 distinct x positions); at 390px all 3 columns stack (3 distinct y positions).
- Tailwind: grid container computes to `display: grid`; 3 columns in one row at 1280px,
  stacked single column at 390px.

### task2-catalogue.html — zero console/page errors, no overflow at either width
- Desktop 1280px: filter panel visible as sidebar; Filters button hidden (`lg:hidden`);
  product grid computes to 3 columns.
- Mobile 390px: product grid computes to 1 column; Filters button visible; filter panel
  hidden initially; clicking Filters opens it and sets `aria-expanded="true"`.
- Filter behaviour (JS): unchecking "Audio" leaves 4 of 6 products visible; setting max
  price to $50 leaves exactly the 2 products priced $35 and $25; "Clear filters" restores
  all 6.
- Cart: clicking Add to Cart on the $199 headset updates the sticky summary to
  "$199.00 USD" at both widths.

### task3-navbar.html — zero console/page errors, no overflow at either width
- Desktop 1280px: "Student Login" CTA visible in the bar; hamburger toggler hidden.
- Mobile 390px: toggler visible; menu collapsed initially; first click opens the menu
  (CTA visible), second click closes it again — Bootstrap collapse works end to end.

## Errors found and fixed

No defects in the deliverable pages. The only issue encountered was environmental
(sandbox browser cannot reach CDNs), handled by the route-interception method above;
no page code was changed for it.
