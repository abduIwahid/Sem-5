# Lab 04 — Verification Summary

Method: every page served locally (`python3 -m http.server`) and loaded in headless
Chromium via Playwright at desktop width **1280px** and mobile width **390px**.
Console errors and page errors were collected on every load; horizontal overflow was
measured as `documentElement.scrollWidth > window.innerWidth`.

## Results (all pages, both widths)

| Page | HTTP | Console/page errors | Horizontal overflow | Component checks |
| --- | --- | --- | --- | --- |
| task1-landing.html | 200 | none | none (1280 / 390) | Nav computed `display: flex`; 3 feature cards render; footer visible |
| task2-gallery.html | 200 | none | none | 6 product cards render at both widths; grid reflows via auto-fit/minmax |
| task3-dashboard.html | 200 | none | none | Desktop: sidebar sits left of main (grid areas). Mobile 390px: sidebar and main share the same x — single-column restack confirmed |
| task4-animated.html | 200 | none | none | Info card visible at both widths (entrance animation completes) |
| task5-portfolio-refactor.html | 200 | none | none | Page renders clean at both widths |

## Errors found and fixed

None. All five pages passed on the first verification run; no code changes were needed
afterwards.

Note: product images in Task 2 come from picsum.photos; in this sandbox they were
fulfilled with a placeholder image during automated checks, and the card layout does not
depend on the image loading (fixed aspect via width/height attributes).
