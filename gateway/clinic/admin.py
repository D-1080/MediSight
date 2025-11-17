from django.contrib import admin
from .models import Patient, Visit, Prediction, Explanation, Outcome

@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display = ("mrn","name","sex","created_at")
    search_fields = ("mrn","name")

@admin.register(Visit)
class VisitAdmin(admin.ModelAdmin):
    list_display = ("id","patient","doctor","created_at")

@admin.register(Prediction)
class PredictionAdmin(admin.ModelAdmin):
    list_display = ("visit","model_id","risk_score","created_at")

admin.site.register(Explanation)
admin.site.register(Outcome)
