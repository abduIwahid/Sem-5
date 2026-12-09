# Verification — Lab 01

Method: every HTML file was loaded via `file://` in headless Chromium (Playwright),
console errors and page errors were collected, and the required elements for each
graded task were asserted in the live DOM.

## task1-result-card.html — PASS (4/4 checks, 0 errors)

- Table exists.
- Merged title row: a `th` with `colspan="4"` reading "Semester Result - Fall 2026".
- Column headers present: Subject, Credit Hours, Marks Obtained, Grade.
- Exactly 5 subject rows in the table body.

## task2-portfolio.html — PASS (6/6 checks, 0 errors)

- Bookmark links `href="#about"`, `href="#projects"`, `href="#contact"` all present.
- Matching section targets with `id="about"`, `id="projects"`, `id="contact"` exist.
- External link (GitHub profile) opens in a new tab with `target="_blank"`.
- Email link (`mailto:`) present.
- Functional test: clicking the Projects and Contact bookmarks updated the page URL
  fragment to `#projects` and `#contact` respectively.

## task3-library.html — PASS (6/6 structural checks)

- Unordered list (5 items), ordered list (5 items) and description list present.
- Text formatting tags `b`, `i` and `u` used.
- Two library images present; one `video` element with `controls` and an MP4 source.

## Notes on external resources

- The sandbox browser's proxy blocks external hosts, so the remote images/video
  produced `ERR_TUNNEL_CONNECTION_FAILED` console errors inside the test browser
  only. The same URLs were verified directly over HTTP and all return content:
  the three Unsplash images return `206 image/jpeg`, and the COMSATS campus video
  returns `206 video/mp4`.
- Fix applied during verification: the first video source (CUI Wah campus MP4)
  did not respond, so it was replaced with the working COMSATS Lahore campus
  video (`https://lahore.comsats.edu.pk/new/assets/videos/cui-lahore.mp4`,
  verified `206 video/mp4`).
- No JavaScript is used in these pages, so there are no script/page errors.
