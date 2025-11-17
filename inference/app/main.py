from fastapi import FastAPI, Depends
from fastapi.responses import ORJSONResponse
from .schemas import PredictIn, PredictOut
from .security import verify_bearer
from . import model
from . import cache
from .config import SERVICE_NAME, SERVICE_VERSION

app = FastAPI(
    title=f"{SERVICE_NAME}",
    version=SERVICE_VERSION,
    default_response_class=ORJSONResponse,
)

@app.get("/healthz")
def healthz():
    return {"status": "ok", "service": SERVICE_NAME, "version": SERVICE_VERSION}

@app.post("/predict", response_model=PredictOut)
def predict(req: PredictIn, _=Depends(verify_bearer)):
    # 1) cache hit?
    cached = cache.get_cache(req.model_name, req.features)
    if cached:
        return cached

    # 2) compute
    out = model.score(req.features, req.model_name)

    # 3) cache set
    cache.set_cache(req.model_name, req.features, out, ttl_sec=600)
    return out
