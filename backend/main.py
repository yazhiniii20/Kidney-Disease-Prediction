from fastapi import FastAPI, UploadFile, File, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from jose import jwt, JWTError
from passlib.context import CryptContext
from sqlalchemy.orm import Session
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import load_img, img_to_array
from tensorflow.keras.applications.mobilenet_v3 import preprocess_input
import numpy as np
import os

from database import SessionLocal, engine
from models import Base, User
from schemas import UserCreate, UserLogin

# -----------------------------
# INIT DATABASE
# -----------------------------
Base.metadata.create_all(bind=engine)

# -----------------------------
# SECURITY CONFIG
# -----------------------------
pwd_context = CryptContext(schemes=["argon2"],deprecated="auto")
SECRET_KEY = "kidneyAI_super_secret"  
ALGORITHM = "HS256"

def hash_password(password):
    return pwd_context.hash(password)

def verify_password(plain, hashed):
    return pwd_context.verify(plain, hashed)

def create_token(data: dict):
    return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# -----------------------------
# FASTAPI SETUP
# -----------------------------
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# LOAD AI MODEL
# -----------------------------
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'
model = load_model("./model/kidney_model.keras")
labels = ["Cyst", "Normal", "Stone", "Tumor"]
IMG_SIZE = (224, 224)


# -------------------------------------------------------
# AUTH ENDPOINTS
# -------------------------------------------------------

@app.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == user.email).first()

    if existing:
        raise HTTPException(status_code=400, detail="Email already exists")

    new_user = User(
        name=user.name,
        email=user.email,
        hashed_password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "Registered successfully"}


@app.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()

    if not db_user or not verify_password(user.password, db_user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_token({"sub": db_user.email})

    return {
        "access_token": token,
        "token_type": "bearer",
        "name": db_user.name  # ⭐ This will help attach to PDF automatically
    }


# -------------------------------------------------------
# AI PREDICTION ENDPOINT
# -------------------------------------------------------

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    contents = await file.read()

    with open("temp.jpg", "wb") as f:
        f.write(contents)

    img = load_img("temp.jpg", target_size=IMG_SIZE)
    arr = img_to_array(img)
    arr = preprocess_input(arr)
    arr = np.expand_dims(arr, axis=0)

    pred = model.predict(arr)[0]

    return {
        "prediction": labels[int(np.argmax(pred))],
        "confidence": f"{np.max(pred)*100:.2f}%"
    }
