from django.urls import path
from .views import MeView, JwtLoginView, JwtRefreshView, LoginView
urlpatterns = [
    path("auth/login/", LoginView.as_view(), name="login"),
    path("auth/refresh/", JwtRefreshView.as_view(), name="refresh"),
    path("me/", MeView.as_view(), name="me"),
]
