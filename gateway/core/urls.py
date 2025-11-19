from django.urls import path
from .views import MeView, LoginView
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path("auth/login/", LoginView.as_view(), name="core-login"),
    # path("auth/refresh/", TokenRefreshView.as_view(), name="core-refresh"),
    path("me/", MeView.as_view(), name="core-me"),
]
