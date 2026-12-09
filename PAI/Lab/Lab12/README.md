# Lab 12 — OpenCV: Image Smoothing and Template Matching (Solved)

Programming for AI (AIC270) — Lab 12 from *AI270_PfAI_Lab manual sp22_v3.1* (manual pp. 175–188,
the last chapter of the manual), fully solved and executed end-to-end. All outputs inside the
notebook are real results produced by running it (OpenCV 5.1.0).

## Contents

| File | What it is |
|---|---|
| `Lab_12_OpenCV.ipynb` | The solved lab — Activities 1–2 + Graded Lab Task 1, with outputs |
| `Lab_12_OpenCV.py` | The same code as a plain Python script |
| `dog.jpg` | Real photograph of a dog in a field, used by all four smoothing examples |
| `gl.png` | Real mountain landscape photograph used by the simple thresholding example (the manual's filename is kept) |
| `lamp.jpg` | Real photograph of a book page under striped sunlight and shadow, used by the adaptive thresholding example |
| `headphone1.jpeg` | Real product photograph of headphones on a white background, used by the template matching example |
| `logo1.jpeg` | The template — an exact crop of the earcup grille in `headphone1.jpeg` |
| `headphone2.jpeg` | Scene with three headphones (the same real photograph placed three times), used by the multiple-objects example |
| `face_person1.jpg`, `face_person2.jpg` | Face templates — exact crops of two faces from `group_photo.jpg`, the recognition system's database |
| `group_photo.jpg` | Real group photograph of four people that the face recognition system searches (Persons 1 and 2 plus two unknown faces) |
| `requirements.txt` | Python packages needed |

## What is solved

- **Activity 1 — OpenCV Image Smoothing** (manual pp. 176–184)
  - Averaging with `cv2.blur()` (3×3) on the dog photograph
  - Median blur with `cv2.medianBlur()` (5)
  - Gaussian blur with `cv2.GaussianBlur()` (5×5)
  - Bilateral filter with `cv2.bilateralFilter()` (9, 75, 75)
  - Simple thresholding: all five types (`THRESH_BINARY`, `THRESH_BINARY_INV`, `THRESH_TRUNC`,
    `THRESH_TOZERO`, `THRESH_TOZERO_INV`) at threshold 160 on the gradient image
  - Adaptive thresholding on the sunlit book page: the global binary threshold keeps only the
    light/shadow bands and loses the text in them, while the adaptive mean and adaptive
    Gaussian results recover the printed text across the whole page — the comparison the
    manual describes
- **Activity 2 — OpenCV Template Matching** (manual pp. 185–187)
  - Single object: `cv.matchTemplate()` with `TM_CCOEFF` + `minMaxLoc()` finds the earcup template at
    exactly (390, 500) in `headphone1.jpeg`; the rectangle is drawn there
  - Multiple objects: `TM_CCOEFF_NORMED` with the manual's threshold 0.52 gives 1,224 points at
    or above threshold, clustered on the three headphones' earcups in `headphone2.jpeg`
    (peak score 0.9992)
- **Lab Task 1 — Face recognition system using template matching** (manual p. 188)
  - A small database of two face templates is matched against a group photo with
    `TM_CCOEFF_NORMED` (threshold 0.9, one detection kept per face). Both known faces are
    recognized at their exact positions with score 1.000 and labeled on the photo; the third
    face in the photo is not in the database and is correctly not recognized
    (its best response to either template stays below the threshold)

## Notes

- The manual's chapter text says "This lab is an extended version of Lab 12" — a typo in the
  manual itself; the chapter is Lab 12 and is solved as printed.
- The manual's examples display with `cv2.imshow()` / `cv2.waitKey()`, which need a desktop
  GUI window. In the notebook the same results are displayed with matplotlib instead;
  every OpenCV operation is the manual's own code. `plt.tight_layout()` is added in the two
  thresholding grids so the subplot titles do not overlap.
- Two manual code errors were corrected and marked with `# FIX:` comments in the notebook:
  the Gaussian blur example's line is missing its closing parenthesis, and the
  multiple-objects example reads a file spelled `headohone2.jpeg` (the generated scene file
  uses the correct spelling `headphone2.jpeg`). The adaptive thresholding plot title also
  corrects the manual's "Gaussain" spelling.
- The manual's template matching code uses `eval('cv.TM_CCOEFF')` /
  `eval('cv.TM_CCOEFF_NORMED')` and prints the full match result in the multiple-objects
  example; both are kept as printed (NumPy summarises the large result array when printing).
- The manual's sample images are not distributed with it, so real royalty-free
  photographs are used under the manual's filenames and roles. `logo1.jpeg` is an exact
  crop of the earcup grille in `headphone1.jpeg`, `headphone2.jpeg` places that same
  photograph three times so the template appears at one scale throughout, and the face
  templates are exact crops from `group_photo.jpg` — so template matching genuinely
  finds every target.

## How to run

```bash
pip install -r requirements.txt
jupyter notebook Lab_12_OpenCV.ipynb   # or open in Colab / VS Code
```

Keep the image files next to the notebook — the code reads them by filename.
