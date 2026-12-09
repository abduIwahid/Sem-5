# Lab 13 - Creating a React Application and Components

CSC336 Web Technologies - COMSATS University Islamabad, Attock Campus
Student: Abdul Wahid (FA24-BAI-024), BS Artificial Intelligence

A Vite + React app (plain JSX, no TypeScript) covering the solved activities
of Lab 13 and all three graded lab tasks.

## How to run

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default http://localhost:5173).

Other scripts: `npm run build` (production build), `npm run preview`
(serve the production build).

## What the solved activities show

- **Activity 1 - Header/Footer composition:** `Header` and `Footer` are
  separate components composed inside `App`.
- **Activity 2 - Reusable ProductCard:** `ProductCard` receives `name`,
  `price` and `inStock` as props; `App` renders an array of products with
  `map()` and a stable `key` for each card.
- **Activity 3 - Controlled form:** the add-student form follows this
  pattern - typing updates state, submitting adds an item without a page
  reload.

## Graded lab tasks

- **Task 1 - Student list mini-app:** components `StudentList`,
  `StudentItem` and `SearchBar`. Students are stored as an array of objects
  in state; the controlled `SearchBar` filters the visible list by name as
  you type (case-insensitive substring match).
- **Task 2 - Add and remove items:** every `StudentItem` has a **Remove**
  button that deletes that student from state, and `AddStudentForm` adds
  new students (name + registration number).
- **Task 3 - Props with children and defaults:** the `Card` component takes
  a `title` prop (default `'Untitled'`) and renders its `children` inside.
  It is demonstrated both with a title supplied and without one (the last
  card on the page shows the default heading "Untitled").

## File map

```
index.html                  Page shell with the #root div
vite.config.js              Vite + React plugin config
src/
  main.jsx                  Mounts <App /> into #root
  App.jsx                   Top-level component; holds student state
  index.css                 App styling
  components/
    Header.jsx              Activity 1 - page header
    Footer.jsx              Activity 1 - page footer
    ProductCard.jsx         Activity 2 - reusable product card (props)
    Card.jsx                Task 3 - title prop with default + children
    SearchBar.jsx           Task 1 - controlled search input
    StudentList.jsx         Task 1 - maps students to StudentItem rows
    StudentItem.jsx         Tasks 1-2 - one student row + Remove button
    AddStudentForm.jsx      Task 2 - controlled add-student form
```
