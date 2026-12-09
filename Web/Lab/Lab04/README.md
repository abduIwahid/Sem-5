# Lab 04 — CSS Advanced Concepts

CSC336 Web Technologies · Abdul Wahid (FA24-BAI-024) · BS AI, COMSATS University Islamabad, Attock Campus

Graded lab tasks from the Lab 04 manual ("3) Graded Lab Tasks"), implemented following the
manual's solved activities (4.1 responsive navbar, 4.2 CSS Grid dashboard, 4.3 animated
interactive card) as the pattern. Each task is a standalone HTML page with its own external
CSS file.

## Task list

| File | Task | Techniques |
| --- | --- | --- |
| `task1-landing.html` / `.css` | 1. Responsive university landing page | Flexbox nav (wraps and centres on mobile), hero, CSS Grid feature cards, footer, fluid `clamp()` type, sticky header |
| `task2-gallery.html` / `.css` | 2. Product card gallery | Six product cards (image, name, description, price, badge, button), `repeat(auto-fit, minmax(260px, 1fr))` grid, absolute-positioned badges, hover + `:focus-within` interaction |
| `task3-dashboard.html` / `.css` | 3. Dashboard layout | `grid-template-areas` (header / sidebar / main / footer), nested auto-fit stats grid, restacks to a single column below 700px |
| `task4-animated.html` / `.css` | 4. Animated information component | `::before` accent bar, transition + transform on hover, `@keyframes` entrance and pulse animations, `prefers-reduced-motion` rule, visible `:focus-visible` state |
| `task5-portfolio-refactor.html` / `.css` | 5. Refactor a previous lab | See below |

## Task 5 refactor target

Task 5 refactors the **Lab 01 one-page portfolio** concept (header/nav, hero, about, skills,
projects, contact, footer for Abdul Wahid). The refactor rebuilds its layout with Flexbox
(sticky navigation) and CSS Grid (skills chips, project cards), centralises all colours,
spacing and radii as CSS custom properties, adds hover transitions, and makes the page fully
responsive with fluid sizing and media queries.

## How to view

Open any `.html` file directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000/task1-landing.html (etc.)
```

Verification results are recorded in `VERIFY.md`.
