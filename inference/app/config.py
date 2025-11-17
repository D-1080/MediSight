import os

INFER_SECRET = os.getenv("INFER_SECRET", "dev-infer-secret")
REDIS_URL = os.getenv("REDIS_URL", "redis://redis:6379/0")
SERVICE_NAME = "medisight-inference"
SERVICE_VERSION = "0.1.0"
