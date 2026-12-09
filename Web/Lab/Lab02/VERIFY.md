# Verification — Lab 02

Method: every HTML file was loaded via `file://` in headless Chromium (Playwright),
console errors and page errors were collected, and the required elements for each
graded task were asserted in the live DOM.

## task1-upload-search.html — PASS (9/9 checks, 0 errors)

- Form exists (the Activity 2 registration form, extended as the task requires).
- File-upload field present with `accept=".pdf,.doc"` (CV upload, PDF/DOC only).
- Search field present: `type="search"` with placeholder exactly "Search programs...".
- Registration fields carried over from Activity 2: required text name, required
  `type="email"`, required `type="password"`, `type="date"`, gender radio group,
  `type="color"`, `type="number"` (min 15, max 60), hobby checkboxes, textarea.
- Related controls grouped with `fieldset`/`legend`; submit and reset buttons present.
- Form uses `enctype="multipart/form-data"` so the file upload can work.

## task2-semantic-profile.html — PASS (8/8 checks)

- `header` containing the page title and a `nav` with four links.
- One `main` containing three `section` elements (About, Projects, Skills) with
  `article` elements inside.
- `figure` with `figcaption` in the About article.
- One `aside` with quick facts and related links.
- One `footer` with a copyright line built using `time datetime="2026"`.
- No generic `div` layout containers are used.

## Notes on external resources

- The sandbox browser's proxy blocks external hosts, so the remote profile image
  produced an `ERR_TUNNEL_CONNECTION_FAILED` console error inside the test browser
  only. The image URL was verified directly over HTTP and returns `206 image/jpeg`.
- No JavaScript is used in these pages, so there are no script/page errors.
