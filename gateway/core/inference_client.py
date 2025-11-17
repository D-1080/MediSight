import httpx, os

INFER_BASE_URL = os.getenv("INFER_BASE_URL", "http://inference:8001")
INFER_SECRET = os.getenv("INFER_SECRET", "dev-infer-secret")

def predict(features: dict, model_name: str = "default") -> dict:
    payload = {"model_name": model_name, "features": features}
    headers = {"Authorization": f"Bearer {INFER_SECRET}"}
    with httpx.Client(timeout=2.0) as client:
        r = client.post(f"{INFER_BASE_URL}/predict", json=payload, headers=headers)
        r.raise_for_status()
        return r.json()
