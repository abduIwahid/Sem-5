# Lab 05 — Responsive Page Layout using Tailwind CSS / Bootstrap

CSC336 Web Technologies · Abdul Wahid (FA24-BAI-024) · BS AI, COMSATS University Islamabad, Attock Campus

Graded lab tasks from the Lab 05 manual ("3) Graded Lab Tasks"), built by extending the
manual's solved activities (Activity 1 Bootstrap card paradigm, Activity 2 Tailwind card
paradigm, Activity 3 Tailwind e-commerce catalogue). Both frameworks are loaded via the CDN
links exactly as the manual teaches: Bootstrap 5.3.3 from jsDelivr and the Tailwind Play CDN.

## Task list

| File | Task | What it does |
| --- | --- | --- |
| `task1-layout-comparison.html` | 1. Responsive multi-column layout comparison | The same 3-column layout built twice on one page: Bootstrap grid (`col-12 col-md-6 col-lg-4`) and Tailwind grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`). Stacks on mobile, 2 columns on tablet, 3 on desktop. An HTML comment at the top records the comparison: both versions needed **0 lines of custom CSS**. |
| `task2-catalogue.html` | 2. Mobile filter drawer | Activity 3's NexusStore catalogue (Tailwind) extended: on small screens the filter sidebar is hidden behind a **Filters** button that toggles it with vanilla JS (it is a static sidebar at the `lg` breakpoint). Filters actually work — category checkboxes, a max-price range slider and the header search box all filter the six products live — and Add to Cart updates the header count and the sticky cart summary. |
| `task3-navbar.html` | 3. Responsive navigation menu | Bootstrap navbar (brand, four links, "Student Login" call-to-action) using `navbar-expand-lg`: full row at 992px and above, collapses into a hamburger menu below 992px via Bootstrap's collapse component (`data-bs-toggle` / `data-bs-target` + `bootstrap.bundle.min.js`). |

## How to view

These pages load Bootstrap and Tailwind from CDNs, so view them with an internet
connection. Open any `.html` file in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000/task2-catalogue.html (etc.)
```

Resize the browser (or use device emulation at ~390px) to check the responsive behaviour:
layout stacking in Task 1, the Filters drawer button in Task 2, and the hamburger menu in
Task 3.

Verification results are recorded in `VERIFY.md`.
