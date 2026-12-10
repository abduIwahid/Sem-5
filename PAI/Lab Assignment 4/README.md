# PAI Lab Assignment 4 — Face Recognition using Template Matching

Programming for AI (AIC270), Lab Assignment 4 (10 marks, CLO-4):
*Build a face recognition system using template matching in OpenCV.*

## How it works

1. **Enrolment** — Haar cascade detects the face in a photo; the crop is
   converted to grayscale, resized to 100×100 and saved in `templates/`
   (one PNG per person).
2. **Recognition** — every face in a test image/frame is cropped the same
   way and compared with all templates using `cv2.matchTemplate`
   (`TM_CCOEFF_NORMED`). Best score wins; below **0.60** the face is
   labelled **Unknown**.

## Files

| File | Purpose |
|---|---|
| `lab_assignment_4.ipynb` | Executed notebook: enrolment, recognition, method comparison, threshold analysis |
| `face_recognition_template_matching.py` | Standalone system (photo + webcam modes) |
| `templates/` | Enrolled face templates (Lena, Messi, Person B) |
| `test_images/` | Sample photos used by the notebook |
| `outputs/` | Annotated result images |

## Run it

```bash
pip install -r requirements.txt

# Enrol a person from a photo, or live from the webcam (SPACE captures)
python face_recognition_template_matching.py --enrol-image myphoto.jpg --name Ali
python face_recognition_template_matching.py --enrol-webcam --name Ali

# Recognise faces in a photo, or live on the webcam (q quits)
python face_recognition_template_matching.py --image test.jpg
python face_recognition_template_matching.py --webcam
```

## Results (from the executed notebook)

- 3 identities enrolled; 22 test faces (brightness/dark/scale/rotation/noise
  variants of the enrolment photos, unenrolled people, and one Haar false
  positive). **21/22 correct** — the single failure is a detection failure
  (a 38×38 px face scaled to 0.7× is missed by the Haar cascade).
- Enrolled-person scores: **0.715–0.996**. Unknown/false-positive best
  scores: **0.332–0.517**. Threshold 0.60 sits in the empty gap.
- `TM_CCORR_NORMED` was compared and rejected: wrong-person scores reach
  0.924, almost overlapping true matches (0.941–0.998).

Honest limitation: only one photo per person was available, so same-person
tests are transformed variants of the enrolment photos, not unseen photos.
Template matching is sensitive to pose/rotation change; several templates
per person would make it more robust.

Sample photos are the standard OpenCV (`lena.jpg`, `messi.jpg`) and
Ultralytics (`zidane.jpg`, `bus.jpg`) test images.
