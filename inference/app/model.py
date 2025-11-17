from typing import Dict, List
import math

# Simple linear scorer with fixed weights; replace with real model later.
_DEFAULT_WEIGHTS = {
    # vitals
    "age": 0.9, "hr": 0.2, "bp": 0.35, "spo2": -0.6, "temp": 0.25, "rr": 0.15,
    # labs
    "hb": -0.25, "wbc": 0.4, "crp": 0.5, "glucose": 0.45, "creatinine": 0.55,
}

def _sigmoid(x: float) -> float:
    return 1.0 / (1.0 + math.exp(-x))

def _normalize(name: str, v: float) -> float:
    # Very rough ranges to keep contributions bounded
    ranges = {
        "age": 100, "hr": 200, "bp": 200, "spo2": 100, "temp": 10, "rr": 60,
        "hb": 20, "wbc": 30_000, "crp": 300, "glucose": 500, "creatinine": 10,
    }
    denom = ranges.get(name, max(1.0, abs(v) if isinstance(v, (int, float)) else 1.0))
    return float(v) / denom

def score(features: Dict[str, float], model_name: str = "default") -> Dict:
    # Compute linear logit
    contributions: Dict[str, float] = {}
    for k, w in _DEFAULT_WEIGHTS.items():
        if k in features and isinstance(features[k], (int, float)):
            norm = _normalize(k, float(features[k]))
            contributions[k] = w * norm

    logit = sum(contributions.values())
    risk = _sigmoid(logit)
    probs = {"neg": round(1 - risk, 4), "pos": round(risk, 4)}

    # Top-K signed impacts
    top = sorted(contributions.items(), key=lambda kv: abs(kv[1]), reverse=True)[:5]
    top_features: List[Dict] = [
        {"feature": k, "value": float(features[k]), "impact": round(v, 4)} for k, v in top
    ]
    return {
        "model_id": model_name,
        "risk_score": round(risk, 4),
        "class_probs": probs,
        "top_features": top_features,
    }
