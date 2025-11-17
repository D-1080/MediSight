from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404
from .models import Patient, Visit, Prediction, Explanation, Outcome
from .serializers import PatientSerializer, VisitSerializer, PredictionSerializer, ExplanationSerializer, OutcomeSerializer

class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.all().order_by("-created_at")
    serializer_class = PatientSerializer
    filterset_fields = ["mrn","name","sex"]

class VisitViewSet(viewsets.ModelViewSet):
    queryset = Visit.objects.select_related("patient","doctor").all().order_by("-created_at")
    serializer_class = VisitSerializer

    def perform_create(self, serializer):
        serializer.save(doctor=self.request.user)

    @action(detail=True, methods=["post"], url_path="predict")
    def predict(self, request, pk=None):
        visit = self.get_object()
        # Merge vitals+labs for features
        features = {}
        features.update(visit.vitals or {})
        features.update(visit.labs or {})

        result = infer_predict(features=features, model_name="default")
        pred, created = Prediction.objects.get_or_create(
            visit=visit,
            defaults={
                "model_id": result.get("model_id", "default"),
                "risk_score": result["risk_score"],
                "class_probs": result["class_probs"],
            },
        )
        if not created:
            pred.risk_score = result["risk_score"]
            pred.class_probs = result["class_probs"]
            pred.save(update_fields=["risk_score", "class_probs"])

        Explanation.objects.update_or_create(
            prediction=pred,
            defaults={"shap_top": result.get("top_features", []), "shap_plot_url": ""},
        )
        return Response(PredictionSerializer(pred).data, status=status.HTTP_201_CREATED)

class PredictionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Prediction.objects.select_related("visit").all().order_by("-created_at")
    serializer_class = PredictionSerializer

class OutcomeViewSet(viewsets.ModelViewSet):
    queryset = Outcome.objects.select_related("visit").all().order_by("-recorded_at")
    serializer_class = OutcomeSerializer
