from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PatientViewSet, VisitViewSet, PredictionViewSet, OutcomeViewSet

router = DefaultRouter()
router.register(r"patients", PatientViewSet, basename="patients")
router.register(r"visits", VisitViewSet, basename="visits")
router.register(r"predictions", PredictionViewSet, basename="predictions")
router.register(r"outcomes", OutcomeViewSet, basename="outcomes")

urlpatterns = [ path("", include(router.urls)) ]
