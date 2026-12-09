# Lab 07 - JavaScript Form Validation, Regular Expressions (CSC336 Web Technologies)

Graded lab tasks for Abdul Wahid (FA24-BAI-024), BS AI, COMSATS Attock.

## Tasks

1. **Task 1 - Workshop registration with a review list** (`task1.html`, `task1-workshop.js`)
   Activity 3's workshop form (name, email, workshop code and matching
   passwords validated with the manual's regex patterns and password rule)
   extended with:
   - a programme selector (BSCS / BSSE),
   - a topic-tags field: comma/semicolon separated, trimmed, empty tags
     discarded (Activity 2's split pattern, with repeated words removed),
   - a review list: a valid submission creates an entry built only with
     `createElement` + `textContent` (never `innerHTML` with untrusted
     input), excluding both password fields, and one delegated click
     listener on the list removes entries.

2. **Task 2 - Resilient course registration interface** (`task2.html`, `task2-registration.js`, `courses.json`, `settings.json`)
   Activity 5's fetch interface extended: `courses.json` and
   `settings.json` load concurrently with `Promise.all`; the settings'
   `registrationOpen` flag enables/disables the Register (POST) button;
   HTTP errors, JSON-parsing errors and network failures are three
   distinct error types with distinct messages; transient failures
   (network, timeout, HTTP 5xx) are retried automatically (5 s timeout
   via `AbortController`, up to 2 retries from settings), and a Reload
   button gives visible manual recovery. The course data follows
   Activity 5's shape (`{ id, title }`).

## How to run

Task 2 uses `fetch`, which cannot read local files, so a local server is
required:

```
cd Lab07
python3 -m http.server 8000
```

Then open `http://localhost:8000/task1.html` and
`http://localhost:8000/task2.html`. (Task 1 also works from `file://`.)

Note: the Register POST targets the endpoint named in `settings.json`
(`api/registrations`). A plain static server has no such endpoint, so a
submission there reports the HTTP failure distinctly and keeps the
entered data for another try - that is the failure-handling behaviour
working as designed; against a real API it displays the created
registration id, as in Activity 5.
