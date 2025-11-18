# inference/app/main.py
import os
import math
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .schemas import PredictIn, PredictOut, TopFeature

INFER_SECRET = os.environ.get("INFER_SECRET", "dev-infer-secret")

app = FastAPI(title="MediSight Inference Stub")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)


@app.get("/healthz")
async def healthz():
    return {"status": "ok", "model": "default"}


@app.post("/predict", response_model=PredictOut)
async def predict(
    body: PredictIn,
    x_infer_secret: str = Header(default=None, alias="X-INFER-SECRET"),
):
    # Simple auth check
    if x_infer_secret != INFER_SECRET:
        raise HTTPException(status_code=403, detail="Invalid infer secret")

    features = body.features or {}

    # Dummy “risk” logic: higher age + CRP => higher risk
    age = float(features.get("age", 50) or 50)
    crp = float(features.get("crp", 5) or 5)
    bp = float(features.get("bp", 120) or 120)

    raw = 0.01 * (age - 40) + 0.02 * (crp - 5) + 0.005 * (bp - 120)
    risk_score = 1 / (1 + math.exp(-raw))  # sigmoid 0–1

    class_probs = {"neg": float(1 - risk_score), "pos": float(risk_score)}

    top_features = [
        TopFeature(feature="age", value=age, impact=0.01 * (age - 40)),
        TopFeature(feature="crp", value=crp, impact=0.02 * (crp - 5)),
        TopFeature(feature="bp", value=bp, impact=0.005 * (bp - 120)),
    ]

    return PredictOut(
        model_id="default",
        risk_score=float(risk_score),
        class_probs=class_probs,
        top_features=top_features,
    )
