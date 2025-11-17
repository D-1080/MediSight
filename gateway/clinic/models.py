from django.db import models
from django.contrib.auth.models import User

class Patient(models.Model):
    mrn = models.CharField(max_length=64, unique=True)
    name = models.CharField(max_length=120)
    dob = models.DateField(null=True, blank=True)
    sex = models.CharField(max_length=16, null=True, blank=True)
    contact = models.CharField(max_length=120, null=True, blank=True)
    consent_flags = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self): return f"{self.mrn} - {self.name}"

class Visit(models.Model):
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name="visits")
    doctor = models.ForeignKey(User, on_delete=models.PROTECT, related_name="visits")
    vitals = models.JSONField(default=dict, blank=True)
    labs = models.JSONField(default=dict, blank=True)
    notes = models.TextField(blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)

class Prediction(models.Model):
    visit = models.OneToOneField(Visit, on_delete=models.CASCADE, related_name="prediction")
    model_id = models.CharField(max_length=64, default="default")
    risk_score = models.FloatField()
    class_probs = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

class Explanation(models.Model):
    prediction = models.OneToOneField(Prediction, on_delete=models.CASCADE, related_name="explanation")
    shap_top = models.JSONField(default=list, blank=True)   # e.g., [{"feature":"age","value":62,"impact":0.14}, ...]
    shap_plot_url = models.CharField(max_length=255, blank=True, default="")

class Outcome(models.Model):
    visit = models.OneToOneField(Visit, on_delete=models.CASCADE, related_name="outcome")
    outcome_label = models.CharField(max_length=64)  # e.g., "confirmed_positive" / "negative"
    recorded_at = models.DateTimeField(auto_now_add=True)
    source = models.CharField(max_length=64, default="manual")
