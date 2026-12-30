import numpy as np


def find_face(image):
    try:
        import cv2
    except ImportError:
        return None
    gray = np.array(image.convert("L"))
    detector = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
    smallest = max(24, min(gray.shape) // 12)
    faces = detector.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(smallest, smallest))
    if len(faces) == 0:
        return None
    return max(faces, key=lambda face: face[2] * face[3])


def head_and_shoulders_box(face, image_size, zoom=2.6):
    left, top, face_width, face_height = [int(value) for value in face]
    width, height = image_size
    side = min(int(face_width * zoom), width, height)
    center_x = left + face_width // 2
    center_y = top + face_height // 2
    box_left = min(max(0, center_x - side // 2), width - side)
    box_top = min(max(0, center_y - int(side * 0.42)), height - side)
    return box_left, box_top, box_left + side, box_top + side


def face_crop(image, zoom=2.6):
    face = find_face(image)
    if face is None:
        return None
    return image.crop(head_and_shoulders_box(face, image.size, zoom))
