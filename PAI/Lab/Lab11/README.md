# Lab 11 — OpenCV (Solved)

Programming for AI (AIC270) — Lab 11 from *AI270_PfAI_Lab manual sp22_v3.1* (manual pp. 156–174),
fully solved and executed end-to-end. All outputs inside the notebook are real results produced by
running it (OpenCV 5.1.0).

## Contents

| File | What it is |
|---|---|
| `Lab_11_OpenCV.ipynb` | The solved lab — Activities 1–6 + Graded Lab Task 1, with outputs |
| `Lab_11_OpenCV.py` | The same code as a plain Python script |
| `cat.jpeg` | Real cat photograph used by Activities 2–4 (500×332, the manual's size) |
| `cat_16x9.jpg` | Real 16:9 photograph of a high-rise facade, named in the Canny edge detection example |
| `baloon.jpg` | Real photograph of hot air balloons, used by the filter and erosion examples |
| `book1.jpg` | Real photograph of an open book, used by the thresholding example |
| `binary.png` | Real photograph of coins on a dark background, used by the contours example (the manual's filename is kept) |
| `jtp_flower.jpg` | Real flower photograph used by the dilation example |
| `cat_copy.jpeg` | The image written by the imwrite() example in Activity 2 |
| `requirements.txt` | Python packages needed |

## What is solved

- **Activity 1** — Installation of OpenCV (Anaconda and pip commands, version verified)
- **Activity 2** — Reading an image with `imread()` and saving with `imwrite()`
  (printed output matches the manual: `Image written to file-system : True`)
- **Activity 3** — Image resizing (60% — printed output matches the manual:
  `Resized Dimensions : (199, 300, 3)`) and rotation by 90°, 180° and 270°
- **Activity 4** — Drawing functions: circle and rectangle; Canny edge detection
- **Activity 5** — Image filters: Box Filter and Filter2D; image thresholding
  (`THRESH_BINARY` at 62 on the dim book page)
- **Activity 6** — Contours with `findContours()` (39 contours found on the coins photograph and drawn),
  erosion and dilation (both of the manual's examples)
- **Lab Task 1** — Six different filters applied to the same image (box, averaging,
  Gaussian, median, bilateral, sharpening via filter2D) with a numerical analysis:
  mean pixel difference from the original and edge strength (Laplacian variance) per filter

## Notes

- The manual numbers its activities 1, 2, 2, 3, 4, 5 (the number 2 is printed twice and the
  contents table lists Activity 4 twice). The notebook renumbers them sequentially 1–6 and
  keeps the manual's activity titles, in the manual's order.
- The manual's examples display with `cv2.imshow()` / `cv2.waitKey()`, which need a desktop
  GUI window. In the notebook the same results are displayed with matplotlib instead;
  every OpenCV operation is the manual's own code.
- Two manual code errors were corrected and marked with `# FIX:` comments in the notebook:
  the `imwrite()` example's argument order, and the Box Filter example's call, which
  passes the input image as its own output with `normalize=False` — on a real photo that
  overwrites the input and saturates the result to white, so the notebook runs the same
  filter normalized instead.
- The manual's sample images are not distributed with it, so real royalty-free
  photographs are used under the manual's filenames and roles. `cat.jpeg` is cropped to
  500×332 so the resizing example reproduces the manual's printed output exactly.
- The manual's erosion/dilation examples read from a Windows path
  (`C:\Users\DEVANSH SHARMA\...`); the notebook reads the same-named files from this folder.

## How to run

```bash
pip install -r requirements.txt
jupyter notebook Lab_11_OpenCV.ipynb   # or open in Colab / VS Code
```

Keep the image files next to the notebook — the code reads them by filename.
