from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import pickle
import re

# Initialize app
app = FastAPI(title="Sentiment Analysis API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for dev only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model + vectorizer
model = pickle.load(open("sentiment_model.pkl", "rb"))
vectorizer = pickle.load(open("vectorizer.pkl", "rb"))

# Request body schema
class TextRequest(BaseModel):
    text: str

# Text cleaning (same as training!)
def clean_text(text):
    if not isinstance(text, str):   # handle NaN / floats
        return ""
    
    text = text.lower()
    text = re.sub(r"http\S+", "", text)
    text = re.sub(r"[^a-zA-Z\s]", "", text)
    text = text.strip()
    return text

# Health check
@app.get("/")
def home():
    return {"message": "Sentiment API is running!"}

# Prediction endpoint
@app.post("/predict")
def predict(request: TextRequest):
    cleaned = clean_text(request.text)
    vectorized = vectorizer.transform([cleaned])
    prediction = model.predict(vectorized)[0]

    return {
        "input_text": request.text,
        "sentiment": prediction,
        "confidence": round(max(model.predict_proba(vectorized)[0]) * 100, 2)
    }