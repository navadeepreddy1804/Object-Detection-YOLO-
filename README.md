# Object-Detection

# Object Detection Web App

A full-stack web application for object detection built using FastAPI, YOLOv8, and a modern Tailwind CSS interface. The application allows users to upload images or capture frames from a live camera to detect objects.

---

## Features

* Upload image for object detection
* Capture image using live camera
* Object detection using YOLOv8
* FastAPI backend for high performance
* Clean and responsive UI using Tailwind CSS
* Frontend and backend communication using JavaScript Fetch API

---

## Tech Stack

* Backend: FastAPI
* Frontend: HTML, Tailwind CSS, JavaScript
* Machine Learning Model: YOLOv8 (Ultralytics)
* Libraries: OpenCV, NumPy

---

## Installation

### 1. Clone the repository

```
git clone <your-repo-link>
cd project
```

### 2. Create virtual environment

```
python -m venv venv
venv\Scripts\activate
```

### 3. Install dependencies

```
pip install fastapi uvicorn python-multipart jinja2 opencv-python ultralytics numpy
```

---

## Run the Application

```
uvicorn main:app --reload
```

Open in browser:
http://127.0.0.1:8000

---

## Usage

### Upload Mode

1. Select the upload option
2. Choose an image file
3. Click detect
4. View detected objects and labels

### Live Mode

1. Select the live option
2. Allow camera access
3. Capture a frame
4. View detected results

---

## Output

* Displays processed image with bounding boxes
* Shows detected object labels

---

## Notes

* Camera permissions must be enabled in the browser
* The YOLO model will download automatically on first run
* Recommended Python version: 3.10

---

## Future Improvements

* Real-time video detection
* Confidence score display
* Video upload support
* GPU acceleration using CUDA
* Deployment to cloud platforms

---

## Contributing

Contributions are welcome. Feel free to fork the repository and submit improvements.

---

## Acknowledgements

* Ultralytics for YOLOv8
* FastAPI for backend framework
