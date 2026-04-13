from fastapi import FastAPI,Request,UploadFile,File
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates
import cv2
import numpy as np
import os
from ultralytics import YOLO
import uvicorn

app=FastAPI()

os.makedirs("static",exist_ok=True)

app.mount("/static",StaticFiles(directory="static"),name="static")
templates=Jinja2Templates(directory="templates")

model=YOLO("yolov8s.pt")

@app.get("/",response_class=HTMLResponse)
def home(request:Request):
    return templates.TemplateResponse(request,"index.html",{"request":request})

@app.post("/detect/")
async def detect(file: UploadFile=File(...)):
    contents=await file.read()
    nparr=np.frombuffer(contents,np.uint8)
    img=cv2.imdecode(nparr,cv2.IMREAD_COLOR)

    results=model(img)[0]

    labels=[]

    for box in results.boxes:
        cls=int(box.cls[0])
        label=model.names[cls]
        labels.append(label)

    annotated=results.plot()

    filename=f"static/upload/{file.filename}"
    cv2.imwrite(filename,annotated)

    return {"image_url":f"/{filename}", "labels":list(set(labels))}

if __name__=="__main__":
    uvicorn.run("main:app",host="127.0.0.1",port=8000,reload=True)