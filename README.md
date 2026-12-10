# Sem-5 — BS Artificial Intelligence, 5th Semester

Code work of **Abdul Wahid (FA24-BAI-024)**, BS Artificial Intelligence at COMSATS University Islamabad, Attock Campus: labs, coding assignments and daily tasks for the 5th semester, organised subject by subject.

**Scope:** this repo holds code only — notebooks, scripts, web pages and their data/assets. Lectures, books and course documents live on the [Study Hub](https://fa24-bai.vercel.app), not here.

## One-time setup (Node.js projects)

The Web labs are separate Node.js projects, and `node_modules` is not stored in this repo — so after cloning, install the dependencies **once**:

1. Install [Node.js (LTS)](https://nodejs.org) if it is not already installed.
2. In the repo root, run the setup script once:
   - **Windows:** double-click `install-all.bat` (or run it from `cmd`)
   - **Mac/Linux:** `bash install-all.sh`
3. Done. From then on, open any project folder and just run:

   ```
   node server.js
   ```

   No per-folder `npm install` is needed again (unless a project's `package.json` changes — then re-run the setup script).

## Subjects

| Folder | Subject | What's inside |
|---|---|---|
| `PAI/` | Programming for AI (AIC270) | Labs 01–12, lab assignment notebooks, lab mid solution, Assignment 3 (TB chest X-ray CNN), Assignment 3 EDA (AI4I predictive maintenance), Assignment 4 (YOLO + Haar eyes + CamShift smart camera), Lab Assignment 4 (face recognition by template matching) |
| `OS/` | Operating Systems (CSC322/323) | Lab code and programs |
| `Web/` | Web Technologies (CSC336) | Per-lab solutions under `Web/Lab/`, practice pages, Lab Assignment 01 and Lab Assignment 03 code |

## PAI Labs (AIC270)

| Lab | Topic |
|---|---|
| Lab 01 | Python data structures and functions |
| Lab 02 | NumPy |
| Lab 03–04 | Logical programming (logpy) |
| Lab 05 | Simulated annealing |
| Lab 06 | Genetic algorithm — OneMax + TSP |
| Lab 07 | Robot controller with a genetic algorithm |
| Lab 08 | Introduction to Keras |
| Lab 10 | Sentiment classification |
| Lab 11 | OpenCV — image operations, edge detection, contours |
| Lab 12 | OpenCV — image smoothing and template matching |

## OS Labs (CSC322)

| Lab | Topic |
|---|---|
| Lab 07 | Inter-Process Communication — shared memory and message passing (System V IPC) |

## Web Labs (CSC336)

Solutions follow the CSC336 Web Technologies Lab Manual (FA26): solved activities plus the graded lab tasks for each lab, in `Web/Lab/LabXX/`.

| Lab | Topic |
|---|---|
| Lab 01 | HTML Basics, Links and Tables |
| Lab 02 | HTML-5 Forms and New Semantic Elements |
| Lab 03 | CSS (Cascading Style Sheets) Basics |
| Lab 04 | CSS Advanced Concepts |
| Lab 05 | Designing Responsive Page Layout using Tailwind CSS / Bootstrap |
| Lab 06 | JavaScript Basics |
| Lab 07 | JavaScript Form Validation, Regular Expressions |
| Lab 08 | jQuery, AJAX and JSON |
| Lab 09 | Request/Response Handling on Server Side (Express.js) |
| Lab 10 | Working with Sessions and Middleware |
| Lab 11 | Database Connectivity through ORM/ODM (Mongoose/MongoDB) |
| Lab 12 | REST API Development and CRUD Operations |
| Lab 13 | Creating a React Application and Components |
| Lab 14 | Using Hooks, Routing and REST API Integration in React |
| Lab 15 | Web Application Security |

## Notes

- New code work is added in the same structure: subject folder first, then `Lab/` or the assignment folder.
- Virtual machine images, `.env` files and editor config are kept out of this repo (see `.gitignore`).
