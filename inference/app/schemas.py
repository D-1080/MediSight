# inference/app/schemas.py
from pydantic import BaseModel, Field
from typing import Dict, List, Any


class PredictIn(BaseModel):
    model_config = {"protected_namespaces": ()}
    model_name: str = "default"
    features: Dict[str, Any] = Field(default_factory=dict)


class TopFeature(BaseModel):
    model_config = {"protected_namespaces": ()}
    feature: str
    value: float
    impact: float


class PredictOut(BaseModel):
    model_config = {"protected_namespaces": ()}
    model_id: str
    risk_score: float
    class_probs: Dict[str, float]
    top_features: List[TopFeature]
