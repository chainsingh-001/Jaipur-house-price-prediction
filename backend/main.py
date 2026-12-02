# uvicorn backend.main:app --reload
from pathlib import Path
import os
import joblib
import pandas as pd

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


# ============================================================
# PATHS
# ============================================================

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = (
    BASE_DIR
    / "models"
    / "jaipur_house_price_xgboost_pipeline.pkl"
)


# ============================================================
# LOAD MODEL
# ============================================================

model = joblib.load(MODEL_PATH)


# ============================================================
# FASTAPI APP
# ============================================================

app = FastAPI(
    title="Jaipur House Price Prediction API",
    description="XGBoost based Jaipur house price prediction API",
    version="1.0.0"
)


# ============================================================
# CORS
# ============================================================

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        FRONTEND_URL,
        "http://localhost:5173"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================
# REQUEST MODEL
# ============================================================

class PropertyInput(BaseModel):

    area_sqft: float
    bathrooms: float
    furnishing: str
    parking: str
    bhk: float
    transaction: str

    area_per_bhk: float
    bathrooms_per_bhk: float
    parking_spaces: float
    covered_parking: float

    ready_to_move: int
    possession_year: float

    status_group: str
    locality_clean: str
    society_grouped: str

    is_luxury_bhk: int


# ============================================================
# ROOT
# ============================================================

@app.get("/")
def root():

    return {
        "message": "Jaipur House Price Prediction API",
        "status": "running"
    }


# ============================================================
# HEALTH CHECK
# ============================================================

@app.get("/health")
def health():

    return {
        "status": "healthy",
        "model": "XGBoost"
    }


# ============================================================
# PREDICTION
# ============================================================

@app.post("/predict")
def predict(property_data: PropertyInput):

    data = property_data.model_dump()

    df = pd.DataFrame([data])

    prediction = model.predict(df)

    predicted_price_lakh = float(
        prediction[0]
    )

    return {
        "predicted_price_lakh": round(
            predicted_price_lakh,
            2
        ),
        "predicted_price_crore": round(
            predicted_price_lakh / 100,
            2
        )
    }