from pydantic import BaseModel, Field
from typing import Dict, List, Any, Optional

class PredictIn(BaseModel):
    model_name: str = "default"
    features: Dict[str, Any] = Field(default_factory=dict)

class TopFeature(BaseModel):
    feature: str
    value: float
    impact: float  # signed contribution

class PredictOut(BaseModel):
    model_id: str
    risk_score: float
    class_probs: Dict[str, float]
    top_features: List[TopFeature]
