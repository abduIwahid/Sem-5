"""Task 2: Face + eye detection/tracking with Haar cascades.

Tracks both eyes in real time, counts blinks, and shows a
"Drowsiness Alert" if the eyes stay closed for more than 2 seconds.
Press q to quit.

Run:  python task2_eye_tracking.py
Requires: opencv-python (see requirements.txt)
"""

import time

import cv2

CLOSED_SECONDS_FOR_ALERT = 2.0
MIN_CLOSED_FRAMES = 2  # ignore single-frame detection dropouts


def load_cascades():
    base = cv2.data.haarcascades
    face_cascade = cv2.CascadeClassifier(base + "haarcascade_frontalface_default.xml")
    eye_cascade = cv2.CascadeClassifier(base + "haarcascade_eye.xml")
    if face_cascade.empty() or eye_cascade.empty():
        raise SystemExit("Haar cascade files not found in OpenCV installation.")
    return face_cascade, eye_cascade


def detect_eyes(frame, face_cascade, eye_cascade):
    """Return (face_box or None, list of eye boxes in frame coordinates)."""
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    faces = face_cascade.detectMultiScale(gray, 1.3, 5)
    if len(faces) == 0:
        return None, []
    x, y, w, h = max(faces, key=lambda f: f[2] * f[3])
    roi_gray = gray[y:y + h, x:x + w]
    eyes = eye_cascade.detectMultiScale(roi_gray, 1.1, 6)
    # Keep the two largest detections in the upper half of the face.
    eyes = [e for e in eyes if e[1] < h * 0.6]
    eyes = sorted(eyes, key=lambda e: e[2] * e[3], reverse=True)[:2]
    return (x, y, w, h), [(x + ex, y + ey, ew, eh) for ex, ey, ew, eh in eyes]


def main():
    face_cascade, eye_cascade = load_cascades()
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        raise SystemExit("Could not open webcam (index 0).")

    blinks = 0
    closed_frames = 0
    closed_since = None
    was_closed = False

    while True:
        ok, frame = cap.read()
        if not ok:
            break

        face, eyes = detect_eyes(frame, face_cascade, eye_cascade)
        eyes_open = face is not None and len(eyes) >= 1

        if face is not None:
            x, y, w, h = face
            cv2.rectangle(frame, (x, y), (x + w, y + h), (255, 0, 0), 2)
            for ex, ey, ew, eh in eyes:
                cv2.rectangle(frame, (ex, ey), (ex + ew, ey + eh), (0, 255, 0), 2)
                cv2.circle(frame, (ex + ew // 2, ey + eh // 2), 3, (0, 0, 255), -1)

        if eyes_open:
            if (was_closed and closed_frames >= MIN_CLOSED_FRAMES
                    and closed_since is not None
                    and time.time() - closed_since <= CLOSED_SECONDS_FOR_ALERT):
                blinks += 1
            closed_frames = 0
            closed_since = None
            was_closed = False
        elif face is not None:
            closed_frames += 1
            if closed_since is None:
                closed_since = time.time()
            was_closed = True

        cv2.putText(frame, f"Blinks: {blinks}", (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 255, 0), 2, cv2.LINE_AA)
        state = "Eyes: OPEN" if eyes_open else ("Eyes: CLOSED" if face is not None else "No face")
        cv2.putText(frame, state, (10, 65),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 255, 255), 2, cv2.LINE_AA)

        if closed_since is not None and time.time() - closed_since > CLOSED_SECONDS_FOR_ALERT:
            cv2.putText(frame, "Drowsiness Alert!", (10, 115),
                        cv2.FONT_HERSHEY_SIMPLEX, 1.2, (0, 0, 255), 3, cv2.LINE_AA)

        cv2.imshow("Task 2 - Eye tracking (q to quit)", frame)
        if cv2.waitKey(1) & 0xFF == ord("q"):
            break

    cap.release()
    cv2.destroyAllWindows()
    print(f"Total blinks counted: {blinks}")


if __name__ == "__main__":
    main()
