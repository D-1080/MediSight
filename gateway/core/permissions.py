from rest_framework.permissions import BasePermission

class IsDoctor(BasePermission):
    def has_permission(self, request, view):
        prof = getattr(getattr(request.user, "profile", None), "role", None)
        return request.user.is_authenticated and prof in {"DOCTOR","ADMIN"}
