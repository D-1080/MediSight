"""Verify the release with a temporary user and a rolled-back fictional visit."""
import math
import os
import secrets
import subprocess
import sys
import time

import django
import httpx

sys.path.insert(0, "/srv/gateway")
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "project.settings")
os.environ["INFER_BASE_URL"] = "http://127.0.0.1:8001/_inference"
django.setup()

from django.contrib.auth import get_user_model
from django.db import transaction
from django.test import Client

inference = subprocess.Popen(
    [sys.executable, "-m", "uvicorn", "combined:application", "--host", "127.0.0.1", "--port", "8001"],
    cwd="/srv/deploy",
)
try:
    for attempt in range(40):
        try:
            if httpx.get("http://127.0.0.1:8001/_inference/healthz").is_success:
                break
        except httpx.ConnectError:
            pass
        time.sleep(0.25)
    else:
        raise RuntimeError("Inference service did not start")

    protected = httpx.get("http://127.0.0.1:8001/api/core/me/", headers={"Host": os.environ["RENDER_EXTERNAL_HOSTNAME"]})
    assert protected.status_code == 401, "Private gateway must require authentication"

    with transaction.atomic():
        password = secrets.token_urlsafe(32)
        username = "release_test_" + secrets.token_hex(10)
        get_user_model().objects.create_user(username=username, password=password)
        client = Client(HTTP_HOST=os.environ["RENDER_EXTERNAL_HOSTNAME"])
        def post(path, payload, expected):
            response = client.post(path, payload, content_type="application/json")
            if response.status_code != expected:
                raise RuntimeError(f"{path} returned {response.status_code}")
            return response.json()

        login = post("/api/core/auth/login/", {"username": username, "password": password}, 200)
        client.defaults["HTTP_AUTHORIZATION"] = "Bearer " + login["access"]
        patient = post("/api/clinic/patients/", {"name": "Fictional release test", "mrn": username}, 201)
        visit = post("/api/clinic/visits/", {"patient": patient["id"], "vitals": {"age":55,"bp":125}, "labs":{"crp":7}}, 201)
        prediction = post(f"/api/clinic/visits/{visit['id']}/predict/", {}, 201)
        assert math.isclose(prediction["risk_score"], 1 / (1 + math.exp(-0.215)))
        assert client.get("/api/clinic/predictions/", {"visit": visit["id"]}).json()["count"] == 1
        transaction.set_rollback(True)
    print("Verified login, fictional visit, inference, and stored prediction. Test transaction rolled back.", flush=True)
finally:
    inference.terminate()
    inference.wait(timeout=10)
