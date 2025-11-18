from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()  # 👈 this line is the key

class UserProfile(models.Model):
    ROLE_CHOICES = [
        ("ADMIN", "Admin"),
        ("DOCTOR", "Doctor"),
        ("ANALYST", "Analyst"),
        ("PATIENT", "Patient"),
    ]

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="profile",
    )
    role = models.CharField(
        max_length=16,
        choices=ROLE_CHOICES,
        default="DOCTOR",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} ({self.role})"
