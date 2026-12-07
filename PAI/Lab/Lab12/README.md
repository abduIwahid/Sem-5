# Lab 12 — OpenCV: Image Smoothing and Template Matching (Solved)

Programming for AI (AIC270) — Lab 12 from *AI270_PfAI_Lab manual sp22_v3.1* (manual pp. 175–188,
the last chapter of the manual), fully solved and executed end-to-end. All outputs inside the
notebook are real results produced by running it (OpenCV 5.1.0).

## Contents

| File | What it is |
|---|---|
| `Lab_12_OpenCV.ipynb` | The solved lab — Activities 1–2 + Graded Lab Task 1, with outputs |
| `Lab_12_OpenCV.py` | The same code as a plain Python script |
| `dog.jpg` | Noisy dog scene used by all four smoothing examples (generated equivalent of the manual's `dog.jpg`) |
| `gl.png` | Grayscale gradient image used by the simple thresholding example (generated equivalent of the manual's `gl.png`) |
| `lamp.jpg` | Unevenly lit page used by the adaptive thresholding example (generated equivalent of the manual's `lamp.jpg`) |
| `headphone1.jpeg` | Scene with one headphone, used by the template matching example (generated equivalent) |
| `logo1.jpeg` | The logo template — an exact crop of the emblem in the headphone scenes (generated equivalent) |
| `headphone2.jpeg` | Scene with three headphones, used by the multiple-objects example (generated equivalent) |
| `face_person1.jpg`, `face_person2.jpg` | Face templates — the recognition system's database |
| `group_photo.jpg` | Group photo the face recognition system searches (Persons 1 and 2 plus one unknown face) |
| `requirements.txt` | Python packages needed |

## What is solved

- **Activity 1 — OpenCV Image Smoothing** (manual pp. 176–184)
  - Averaging with `cv2.blur()` (3×3) on the noisy dog image
  - Median blur with `cv2.medianBlur()` (5) — visibly removes the salt-and-pepper noise
  - Gaussian blur with `cv2.GaussianBlur()` (5×5)
  - Bilateral filter with `cv2.bilateralFilter()` (9, 75, 75)
  - Simple thresholding: all five types (`THRESH_BINARY`, `THRESH_BINARY_INV`, `THRESH_TRUNC`,
    `THRESH_TOZERO`, `THRESH_TOZERO_INV`) at threshold 160 on the gradient image
  - Adaptive thresholding on the unevenly lit page: the global binary threshold loses the dark
    half of the page completely, while the adaptive mean and adaptive Gaussian results recover
    the text everywhere — the comparison the manual describes
- **Activity 2 — OpenCV Template Matching** (manual pp. 185–187)
  - Single object: `cv.matchTemplate()` with `TM_CCOEFF` + `minMaxLoc()` finds the logo at
    exactly (480, 236) in `headphone1.jpeg`; the rectangle is drawn there
  - Multiple objects: `TM_CCOEFF_NORMED` with the manual's threshold 0.52 gives 95 points at or
    above threshold, forming exactly 3 clusters — one on each headphone's logo in
    `headphone2.jpeg` (peak score 0.9998)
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
- The manual's sample images are not distributed with it, so the images in this folder are
  generated equivalents with the same filenames and roles. `dog.jpg` carries Gaussian and
  salt-and-pepper noise so the smoothing filters have a visible effect; `logo1.jpeg` is an
  exact crop of the emblem drawn in the headphone scenes, and the faces in `group_photo.jpg`
  are the same images as the face templates, so template matching genuinely finds them.

## How to run

```bash
pip install -r requirements.txt
jupyter notebook Lab_12_OpenCV.ipynb   # or open in Colab / VS Code
```

Keep the image files next to the notebook — the code reads them by filename.
