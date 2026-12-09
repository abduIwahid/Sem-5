# Lab 13 - Verification

Date: 2026-12-09. Environment: Node v24.22.1, npm 10.9.4, Vite 5, React 18.

## Production build

`npm install` (62 packages) followed by `npm run build` - **succeeded, no
errors**. Output: `dist/index.html` plus bundled JS (146.58 kB, gzip 47.32 kB)
and CSS (1.83 kB).

## Browser verification (Playwright, Chromium headless)

The production build was served with `vite preview` on port 4173 and driven
with Playwright. All 15 Lab 13 checks passed:

- Header renders ("CUI Web Technologies") and footer renders.
- Activity 2: exactly 3 ProductCards render from the products array.
- Task 1: student list renders all 5 students; typing "saeed" in the
  SearchBar filters the list to exactly 1 (Saeed Shah); clearing the search
  restores all 5.
- Task 2: submitting the add-student form (name "Test Student", reg no.
  "FA24-BAI-099") grows the list to 6 and the new student is visible;
  clicking that item's Remove button returns the list to 5 and the student
  is gone.
- Task 3: a Card with a supplied title renders that title, and a Card used
  without a title renders the default heading "Untitled".
- Zero console errors and zero page errors during the whole run.
