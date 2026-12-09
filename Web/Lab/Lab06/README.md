# Lab 06 - JavaScript Basics (CSC336 Web Technologies)

Graded lab tasks for Abdul Wahid (FA24-BAI-024), BS AI, COMSATS Attock.
Each task is a JavaScript program plus a small harness page that loads the
script and renders its output in the page; the same output is also logged
to the browser console.

## Tasks

1. **Task 1 - Safe marks analyser** (`task1-marks-analyser.js`, `task1.html`)
   `analyseMarks(rawMarks)` converts and validates every mark (blank,
   non-numeric, non-finite or out-of-range values throw a clear `Error`),
   returns `{ count, total, average, passed, highest }` with a pass
   threshold of 50, never modifies the input array, and handles an empty
   array as `{ count: 0, total: 0, average: null, passed: [], highest: null }`.
   Demo data is Activity 1's marks: 78, 45, 90, 60.

2. **Task 2 - Non-mutating catalogue report** (`task2-catalogue-report.js`, `task2.html`)
   `buildReport(books, searchText, discount = 0.10)` over the Activity 3
   catalogue, using map/filter/reduce/find/some/every/sort: normalised
   titles, case-insensitive search matches, discounted copies of available
   books, total stock value and an ascending price ranking - all on copies,
   so the original array is unchanged.

3. **Task 3 - Reusable revision tracker** (`tracker.js`, `app.js`, `task3.html`)
   ES module exporting `createTracker(start = 0)` with `add(...minutes)`,
   `current()` and `reset()`, state held in a closure. `app.js` creates two
   independent trackers and shows that resetting one does not affect the
   other.

## How to run

Task 3 uses an ES module import, so serve the folder over HTTP (module
imports do not work from `file://`):

```
cd Lab06
python3 -m http.server 8000
```

Then open `http://localhost:8000/task1.html`, `task2.html` and
`task3.html`. Tasks 1 and 2 also work by simply opening their harness
pages, and every script's logic can be run from the browser console.
