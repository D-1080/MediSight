import hashlib, json, time
import redis
from .config import REDIS_URL

_r: redis.Redis | None = None

def get_client() -> redis.Redis:
    global _r
    if _r is None:
        _r = redis.from_url(REDIS_URL, decode_responses=True)
    return _r

def _fingerprint(model_name: str, features: dict) -> str:
    body = json.dumps({"m": model_name, "f": features}, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(body.encode()).hexdigest()

def get_cache(model_name: str, features: dict) -> dict | None:
    r = get_client()
    key = f"pred:{_fingerprint(model_name, features)}"
    val = r.get(key)
    return json.loads(val) if val else None

def set_cache(model_name: str, features: dict, payload: dict, ttl_sec: int = 600):
    r = get_client()
    key = f"pred:{_fingerprint(model_name, features)}"
    r.setex(key, ttl_sec, json.dumps(payload))
