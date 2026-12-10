"""Task 3: Object tracking with CamShift.

Select the target in the first frame with the mouse (drag a box),
or press y to take the highest-confidence YOLO detection as the
target. Tracks with HSV hue histogram + back projection and
cv2.CamShift(), drawing the rotated box and the centre path.
Press q to quit, r to re-select.

Run:  python task3_camshift_tracking.py            (webcam)
      python task3_camshift_tracking.py video.mp4  (video file)
Requires: opencv-python, ultralytics (see requirements.txt)
"""

import sys

import cv2
import numpy as np


def hue_histogram(frame, box):
    x, y, w, h = box
    roi = frame[y:y + h, x:x + w]
    hsv = cv2.cvtColor(roi, cv2.COLOR_BGR2HSV)
    mask = cv2.inRange(hsv, np.array((0, 60, 32)), np.array((180, 255, 255)))
    hist = cv2.calcHist([hsv], [0], mask, [180], [0, 180])
    cv2.normalize(hist, hist, 0, 255, cv2.NORM_MINMAX)
    return hist


def back_projection(frame, hist):
    hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
    return cv2.calcBackProject([hsv], [0], hist, [0, 180], 1)


def yolo_box(frame):
    from ultralytics import YOLO

    model = YOLO("yolo11n.pt")
    results = model(frame, conf=0.25, verbose=False)[0]
    if len(results.boxes) == 0:
        return None
    best = int(results.boxes.conf.argmax())
    x1, y1, x2, y2 = (int(v) for v in results.boxes.xyxy[best])
    return x1, y1, x2 - x1, y2 - y1


def main():
    source = sys.argv[1] if len(sys.argv) > 1 else 0
    if isinstance(source, str) and source.isdigit():
        source = int(source)
    cap = cv2.VideoCapture(source)
    if not cap.isOpened():
        raise SystemExit(f"Could not open video source: {source}")

    ok, frame = cap.read()
    if not ok:
        raise SystemExit("Could not read the first frame.")

    print("Drag a box around the target, then press ENTER/SPACE to confirm.")
    print("Press c without selecting to use the top YOLO detection instead.")
    print("Press q to quit during tracking.")
    box = cv2.selectROI("Select target (ENTER to confirm)", frame, False)
    cv2.destroyWindow("Select target (ENTER to confirm)")
    if box[2] == 0 or box[3] == 0:
        print("No mouse selection; trying YOLO box instead.")
        box = yolo_box(frame)
        if box is None:
            raise SystemExit("No target selected and YOLO found nothing.")

    hist = hue_histogram(frame, box)
    track_window = box
    path = []
    criteria = (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 10, 1)

    while True:
        ok, frame = cap.read()
        if not ok:
            break

        dst = back_projection(frame, hist)
        ret, track_window = cv2.CamShift(dst, track_window, criteria)
        pts = cv2.boxPoints(ret).astype(int)
        centre = (int(ret[0][0]), int(ret[0][1]))
        path.append(centre)

        cv2.polylines(frame, [pts], True, (0, 255, 0), 2)
        for i in range(1, len(path)):
            cv2.line(frame, path[i - 1], path[i], (0, 0, 255), 2)
        cv2.circle(frame, centre, 4, (0, 0, 255), -1)
        cv2.putText(frame, f"Centre: {centre}", (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2, cv2.LINE_AA)

        cv2.imshow("Task 3 - CamShift tracking (q to quit)", frame)
        if cv2.waitKey(30) & 0xFF == ord("q"):
            break

    cap.release()
    cv2.destroyAllWindows()


if __name__ == "__main__":
    main()
