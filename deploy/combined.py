"""Run both ASGI apps in one worker on the small Render instance."""
import sys

sys.path[:0] = ["/srv/gateway", "/srv/inference"]

from starlette.applications import Starlette
from starlette.routing import Mount
from project.asgi import application as gateway
from app.main import app as inference

application = Starlette(routes=[
    Mount("/_inference", app=inference),
    Mount("/", app=gateway),
])
