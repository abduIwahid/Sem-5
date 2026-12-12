# PAI Assignment 4 — Smart Camera System

Programming for AI (AIC270), CLO-3: YOLO object detection, Haar-cascade eye detection/tracking, and CamShift object tracking.

## Setup

```bash
pip install -r requirements.txt
```

`yolo11n.pt` (5.6 MB) is not stored in the repo; Ultralytics downloads it automatically on first run. OpenCV is pinned below version 5 because the Haar cascade XML files ship with the 4.x package.

## What is where

| File | What it does |
|---|---|
| `assignment_4.ipynb` | Executed notebook: all four tasks run on sample images/video with real outputs |
| `task1_yolo_webcam.py` | Real-time webcam YOLO detection: boxes, labels, confidence, per-class counts, FPS; `+`/`-` switches confidence 0.25/0.50/0.75, `q` quits |
| `task2_eye_tracking.py` | Webcam face + eye tracking (Haar cascades), blink counter, "Drowsiness Alert" after eyes closed > 2 s; `q` quits |
| `task3_camshift_tracking.py` | CamShift tracking: drag a box around the target in the first frame (or cancel selection to use the top YOLO box); rotated box + centre path; `q` quits. Optional argument: a video file path instead of the webcam |
| `sample_images/` | Input images used by the notebook (Ultralytics/COCO/OpenCV samples) |
| `outputs/` | Annotated result images produced by the notebook |

## Running

```bash
python task1_yolo_webcam.py
python task2_eye_tracking.py
python task3_camshift_tracking.py            # webcam
python task3_camshift_tracking.py video.mp4  # video file
```

The notebook experiments were executed headless (no webcam): YOLO on three multi-object images with a confidence-threshold comparison, Haar face/eye detection on a face photo plus the blink/drowsiness state logic tested on a labelled synthetic eye-state sequence, CamShift on a generated moving-object sequence with measured centre error, and Task 4 failure tests (low light, occlusion, fast motion, motion blur). The three webcam scripts are the live versions of Tasks 1–3 and need a laptop with a webcam.
