"""Task 1: Real-time YOLO object detection on webcam.

Shows bounding boxes, class labels, confidence scores, per-class
counts and FPS on every frame. Press q to quit, +/- to change the
confidence threshold (0.25 / 0.50 / 0.75).

Run:  python task1_yolo_webcam.py
Requires: ultralytics, opencv-python (see requirements.txt)
The yolo11n.pt weights download automatically on first run.
"""

import time
from collections import Counter

import cv2
from ultralytics import YOLO

THRESHOLDS = [0.25, 0.50, 0.75]


def main():
    model = YOLO("yolo11n.pt")
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        raise SystemExit("Could not open webcam (index 0).")

    conf_idx = 0
    prev_time = time.time()

    while True:
        ok, frame = cap.read()
        if not ok:
            break

        conf = THRESHOLDS[conf_idx]
        results = model(frame, conf=conf, verbose=False)[0]
        annotated = results.plot()

        counts = Counter(model.names[int(c)] for c in results.boxes.cls)
        now = time.time()
        fps = 1.0 / max(now - prev_time, 1e-6)
        prev_time = now

        lines = [f"FPS: {fps:.1f}   conf >= {conf:.2f}   (+/- to change, q to quit)"]
        lines += [f"{name}: {n}" for name, n in sorted(counts.items())]
        for i, line in enumerate(lines):
            y = 28 + i * 26
            cv2.putText(annotated, line, (10, y), cv2.FONT_HERSHEY_SIMPLEX,
                        0.7, (0, 0, 0), 3, cv2.LINE_AA)
            cv2.putText(annotated, line, (10, y), cv2.FONT_HERSHEY_SIMPLEX,
                        0.7, (0, 255, 0), 1, cv2.LINE_AA)

        cv2.imshow("Task 1 - YOLO webcam detection", annotated)
        key = cv2.waitKey(1) & 0xFF
        if key == ord("q"):
            break
        if key in (ord("+"), ord("=")):
            conf_idx = min(conf_idx + 1, len(THRESHOLDS) - 1)
        if key == ord("-"):
            conf_idx = max(conf_idx - 1, 0)

    cap.release()
    cv2.destroyAllWindows()


if __name__ == "__main__":
    main()
