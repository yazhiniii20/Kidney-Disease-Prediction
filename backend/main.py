from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import load_img, img_to_array
from tensorflow.keras.applications.mobilenet_v3 import preprocess_input  # ⭐ Important
import numpy as np
import os

# Optional: reduce TensorFlow log spam
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'

app = FastAPI()

# Allow connection from frontend (React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model
model = load_model("./model/kidney_model.keras")

# Class labels
labels = ["Cyst", "Normal", "Stone", "Tumor"]
IMG_SIZE = (224, 224)

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    # Read uploaded file
    contents = await file.read()

    # Save as temp file
    with open("temp.jpg", "wb") as f:
        f.write(contents)

    # Preprocess same as training
    img = load_img("temp.jpg", target_size=IMG_SIZE)
    arr = img_to_array(img)
    arr = preprocess_input(arr)  # ⭐ Matches training pipeline
    arr = np.expand_dims(arr, axis=0)

    # Model inference
    pred = model.predict(arr)[0]
    
    return {
        "prediction": labels[int(np.argmax(pred))],
        "confidence": f"{np.max(pred)*100:.2f}%"
    }
