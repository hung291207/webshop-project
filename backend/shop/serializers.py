from django.contrib.auth.models import User
from django.db import IntegrityError
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import Item


class ItemSerializer(serializers.ModelSerializer):
    seller = serializers.CharField(source="seller.username", read_only=True)

    class Meta:
        model = Item
        fields = ["id", "title", "description", "price", "date_added", "seller"]
        read_only_fields = ["id", "date_added"]

    def validate_price(self, price):
        if price < 0:
            raise serializers.ValidationError("Price cannot be negative.")
        return price


class PriceSerializer(ItemSerializer):
    class Meta:
        model = Item
        fields = ["price"]


class LoginSerializer(TokenObtainPairSerializer):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["password"].trim_whitespace = False


class PasswordChangeSerializer(serializers.Serializer):
    old_password = serializers.CharField(write_only=True, trim_whitespace=False)
    new_password = serializers.CharField(write_only=True, trim_whitespace=False)


class SignupSerializer(serializers.ModelSerializer):
    email = serializers.CharField(max_length=254)
    password = serializers.CharField(write_only=True, trim_whitespace=False)

    class Meta:
        model = User
        fields = ["username", "email", "password"]

    def create(self, validated_data):
        try:
            return User.objects.create_user(**validated_data)
        except IntegrityError:
            username = User.normalize_username(validated_data["username"])
            if User.objects.filter(username=username).exists():
                raise serializers.ValidationError(
                    {"username": "A user with that username already exists."}
                )
            raise
