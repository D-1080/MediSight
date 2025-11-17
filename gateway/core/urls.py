from django.urls import path
from .views import MeView, JwtLoginView, JwtRefreshView
urlpatterns = [
    path("auth/login/", JwtLoginView.as_view(), name="login"),
    path("auth/refresh/", JwtRefreshView.as_view(), name="refresh"),
    path("me/", MeView.as_view(), name="me"),
]
