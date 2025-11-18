from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from django.contrib.auth.models import User
from .serializers import UserSerializer, MeUpdateSerializer


class LoginView(TokenObtainPairView):
    permission_classes = [AllowAny]
    authentication_classes = []

class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request): 
        return Response(UserSerializer(request.user).data)
    def patch(self, request):
        ser = MeUpdateSerializer(request.user, data=request.data, partial=True)
        ser.is_valid(raise_exception=True); 
        ser.save(); 
        return Response({"ok": True})

# expose JWT views directly
JwtLoginView = TokenObtainPairView
JwtRefreshView = TokenRefreshView
