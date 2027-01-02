from .models import UserProfile
from django.contrib.auth import authenticate
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authtoken.models import Token

from .serializers import RegisterSerializer


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            user = serializer.save()
            token, created = Token.objects.get_or_create(user=user)

            return Response({
                "message": "Registration successful!",
                "token": token.key,
                "user": {
                    "username": user.username,
                    "email": user.email
                }
            }, status=status.HTTP_201_CREATED)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is not None:
            token, created = Token.objects.get_or_create(user=user)

            return Response({
                "message": "Login successful!",
                "token": token.key,
                "user": {
                    "username": user.username,
                    "email": user.email
                }
            })

        return Response({
            "error": "Invalid username or password."
        }, status=status.HTTP_401_UNAUTHORIZED)



class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        profile, created = UserProfile.objects.get_or_create(
            user=user
        )

        return Response({
            "username": user.username,
            "email": user.email,
            "gender": profile.gender,
            "phone": profile.phone,
            "address": profile.address,
            "city": profile.city,
            "district": profile.district,
            "state": profile.state,
            "country": profile.country
        })

    def put(self, request):
        user = request.user
        profile, created = UserProfile.objects.get_or_create(
            user=user
        )

        fields = [
            "gender",
            "phone",
            "address",
            "city",
            "district",
            "state",
            "country"
        ]

        for field in fields:
            if field in request.data:
                setattr(profile, field, request.data[field])

        profile.save()

        return Response({
            "message": "Profile updated successfully!"
        })



class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.auth.delete()

        return Response({
            "message": "Logout successful!"
        }, status=status.HTTP_200_OK)
