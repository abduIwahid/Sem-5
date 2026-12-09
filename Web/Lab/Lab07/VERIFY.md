# Lab 07 - Verification

Method: served the folder with `python3 -m http.server` and exercised
both pages in headless Chromium (Playwright), collecting console errors
and page errors and driving the forms with invalid and valid data.
Date: 9 December 2026.

## Console / page errors

| Page | Console errors | Page errors |
|---|---|---|
| task1.html | 0 | 0 |
| task2.html | 0 | 0 |

## Behaviour checks

- **Task 1, invalid submit** (name "A", email "not-an-email", code
  "XYZ"): the name, email and workshop-code validation messages all
  appeared, and no review-list entry was created (0 entries).
- **Task 1, valid submit** (name Abdul Wahid, code 1AB23CD456,
  programme BSCS, tags "HTML, CSS ; JavaScript,, ", matching valid
  passwords): exactly 1 review-list entry appeared containing the name,
  programme, email, code and the parsed tags [HTML, CSS, JavaScript]
  (empty tag discarded); the password text does not appear anywhere in
  the entry. Clicking the entry's Remove button (delegated listener)
  removed it (back to 0 entries).
- **Task 2**: `courses.json` and `settings.json` loaded - all 5 courses
  rendered in the list and 5 course options (plus the placeholder)
  filled the dropdown; status read "Loaded 5 courses. Registration is
  open (Fall 2026)." and the Register button was enabled, matching
  `registrationOpen: true` in settings.json. Fetch succeeded over HTTP
  with no failed requests.

All checks passed.
