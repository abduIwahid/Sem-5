"""Face recognition using template matching in OpenCV.

Enrolment: a face is detected with a Haar cascade, cropped, converted to
grayscale, resized to 100x100 and stored as a template image in templates/.
Recognition: every face in a test image/frame is matched against all
templates with cv2.matchTemplate (TM_CCOEFF_NORMED). The best score wins;
below the threshold the face is labelled "Unknown".

Usage:
    python face_recognition_template_matching.py --enrol-image photo.jpg --name Ali
    python face_recognition_template_matching.py --enrol-webcam --name Ali
    python face_recognition_template_matching.py --image test.jpg
    python face_recognition_template_matching.py --webcam
"""

import argparse
import os

import cv2

TEMPLATE_SIZE = (100, 100)
DEFAULT_THRESHOLD = 0.60
TEMPLATES_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "templates")

face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)


def detect_faces(image):
    """Return (grayscale image, list of (x, y, w, h) face boxes)."""
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    faces = face_cascade.detectMultiScale(gray, 1.1, 5, minSize=(30, 30))
    return gray, [tuple(int(v) for v in f) for f in faces]


def make_template(gray, box):
    x, y, w, h = box
    return cv2.resize(gray[y:y + h, x:x + w], TEMPLATE_SIZE)


def enrol_from_image(image_path, name):
    image = cv2.imread(image_path)
    if image is None:
        raise SystemExit(f"Could not read {image_path}")
    gray, faces = detect_faces(image)
    if not faces:
        raise SystemExit("No face detected in the enrolment photo.")
    box = max(faces, key=lambda b: b[2] * b[3])
    os.makedirs(TEMPLATES_DIR, exist_ok=True)
    path = os.path.join(TEMPLATES_DIR, f"{name}.png")
    cv2.imwrite(path, make_template(gray, box))
    print(f"Enrolled '{name}' -> {path}")


def load_templates():
    templates = {}
    if os.path.isdir(TEMPLATES_DIR):
        for filename in sorted(os.listdir(TEMPLATES_DIR)):
            if filename.lower().endswith((".png", ".jpg")):
                name = os.path.splitext(filename)[0]
                templates[name] = cv2.imread(
                    os.path.join(TEMPLATES_DIR, filename), cv2.IMREAD_GRAYSCALE
                )
    return templates


def recognise_face(face_template, templates, threshold=DEFAULT_THRESHOLD):
    """Return (label, best score, all scores) for one cropped face."""
    scores = {
        name: float(cv2.matchTemplate(face_template, tpl, cv2.TM_CCOEFF_NORMED).max())
        for name, tpl in templates.items()
    }
    best_name = max(scores, key=scores.get)
    label = best_name if scores[best_name] >= threshold else "Unknown"
    return label, scores[best_name], scores


def annotate(image, threshold=DEFAULT_THRESHOLD):
    """Detect and label every face in an image. Returns (image, results)."""
    templates = load_templates()
    if not templates:
        raise SystemExit("No templates found. Enrol someone first.")
    gray, faces = detect_faces(image)
    results = []
    for box in faces:
        label, score, scores = recognise_face(make_template(gray, box), templates, threshold)
        x, y, w, h = box
        colour = (0, 200, 0) if label != "Unknown" else (0, 0, 255)
        cv2.rectangle(image, (x, y), (x + w, y + h), colour, 2)
        cv2.putText(image, f"{label} {score:.2f}", (x, y - 8),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.7, colour, 2)
        results.append({"box": box, "label": label, "score": score, "scores": scores})
    return image, results


def run_image(image_path, threshold):
    image = cv2.imread(image_path)
    if image is None:
        raise SystemExit(f"Could not read {image_path}")
    annotated, results = annotate(image, threshold)
    for r in results:
        print(r["label"], f"{r['score']:.3f}", r["scores"])
    if not results:
        print("No face detected.")
    cv2.imshow("Face Recognition", annotated)
    cv2.waitKey(0)
    cv2.destroyAllWindows()


def run_webcam(threshold):
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        raise SystemExit("Could not open webcam.")
    print("Press q to quit.")
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        annotated, _ = annotate(frame, threshold)
        cv2.imshow("Face Recognition - q to quit", annotated)
        if cv2.waitKey(1) & 0xFF == ord("q"):
            break
    cap.release()
    cv2.destroyAllWindows()


def enrol_from_webcam(name):
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        raise SystemExit("Could not open webcam.")
    print("Look at the camera. Press SPACE to capture your template, q to quit.")
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        gray, faces = detect_faces(frame)
        for x, y, w, h in faces:
            cv2.rectangle(frame, (x, y), (x + w, y + h), (0, 200, 0), 2)
        cv2.imshow("Enrol - SPACE to capture", frame)
        key = cv2.waitKey(1) & 0xFF
        if key == ord(" ") and faces:
            box = max(faces, key=lambda b: b[2] * b[3])
            os.makedirs(TEMPLATES_DIR, exist_ok=True)
            path = os.path.join(TEMPLATES_DIR, f"{name}.png")
            cv2.imwrite(path, make_template(gray, box))
            print(f"Enrolled '{name}' -> {path}")
            break
        if key == ord("q"):
            break
    cap.release()
    cv2.destroyAllWindows()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--enrol-image", metavar="PHOTO")
    parser.add_argument("--enrol-webcam", action="store_true")
    parser.add_argument("--name", help="person name for enrolment")
    parser.add_argument("--image", metavar="PHOTO", help="recognise faces in a photo")
    parser.add_argument("--webcam", action="store_true", help="recognise faces live")
    parser.add_argument("--threshold", type=float, default=DEFAULT_THRESHOLD)
    args = parser.parse_args()

    if args.enrol_image:
        if not args.name:
            parser.error("--enrol-image needs --name")
        enrol_from_image(args.enrol_image, args.name)
    elif args.enrol_webcam:
        if not args.name:
            parser.error("--enrol-webcam needs --name")
        enrol_from_webcam(args.name)
    elif args.image:
        run_image(args.image, args.threshold)
    elif args.webcam:
        run_webcam(args.threshold)
    else:
        parser.print_help()


if __name__ == "__main__":
    main()
