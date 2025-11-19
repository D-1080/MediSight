from django.contrib.auth import get_user_model
from django.core.exceptions import ObjectDoesNotExist
from rest_framework import serializers

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    role = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ["id", "username", "role"]

    def get_role(self, obj):
        """
        Safely return obj.profile.role if it exists AND table exists,
        otherwise None. This prevents 500s when profile is absent or
        migrations not yet applied.
        """
        try:
            # This may hit DB and fail if table missing, so guard.
            profile = obj.profile
            return profile.role
        except ObjectDoesNotExist:
            return None
        except Exception:
            # Covers ProgrammingError when core_userprofile table doesn't exist
            return None


# from rest_framework import serializers
# from django.contrib.auth.models import User
# from .models import UserProfile

# class UserSerializer(serializers.ModelSerializer):
#     role = serializers.CharField(source="profile.role", read_only=True)
#     class Meta:
#         model = User
#         fields = ["id","username","email","first_name","last_name","role"]

# class MeUpdateSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = User
#         fields = ["first_name","last_name","email"]
