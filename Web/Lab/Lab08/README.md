# Lab 08 — jQuery, AJAX and JSON

CSC336 Web Technologies — Lab 08 solutions (activities + graded lab tasks).

## Run

```bash
npm install
npm start          # server.js on http://localhost:3000
```

Then open the pages from the served `public/` folder, e.g.
http://localhost:3000/activity1.html

## Contents

| File | What it does |
|---|---|
| `public/activity1.html` | jQuery event handling — hide, show and change text of an element |
| `public/activity2.html` | Form validation with jQuery (name and email required) |
| `public/activity3.html` | Displaying a JSON object with jQuery |
| `public/activity4.html` | AJAX fetch of users from the JSONPlaceholder API into a table |
| `public/activity5.html` | AJAX fetch of students from the local server (`GET /students`) without reloading |
| `public/activity6.html` | Registration form submitted via AJAX (`POST /register`) |
| `public/task1.html` | **Lab Task 1** — Product upload form with jQuery validation (price must be a positive number), sent via AJAX to `POST /products` |
| `public/task2.html` | **Lab Task 2** — Filterable posts list: posts fetched via AJAX, search box filters by title with jQuery |
| `public/task3.html` | **Lab Task 3** — Weather lookup app: city name → AJAX requests → temperature and condition displayed dynamically |
| `server.js` | Express server: static pages plus `/students`, `/register` and `/products` (with server-side price validation) endpoints |

Notes: jQuery 3.7.1 is included locally (`public/jquery.min.js`) so the pages also work offline.
Activities 4 and Task 2 use the public JSONPlaceholder API. Task 3 uses the
keyless Open-Meteo geocoding + forecast APIs (the manual's OpenWeatherMap example
needs a personal API key; Open-Meteo provides the same flow without one).
