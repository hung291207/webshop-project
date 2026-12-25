from django.contrib.auth.models import User
from django.db import transaction
from django.shortcuts import redirect, render
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.response import Response

from .models import Item
from .serializers import ItemSerializer, SignupSerializer


def landing(request):
    if request.method == "POST":
        populate_database()
        return redirect("/?populated=1")
    return render(request, "shop/landing.html", {"populated": request.GET.get("populated") == "1"})


@transaction.atomic
def populate_database():
    User.objects.all().delete()  # Also deletes their items.
    for i in range(1, 7):
        username = f"testuser{i}"
        user = User.objects.create_user(username, f"{username}@shop.aa", f"pass{i}")
        if i <= 3:
            for j in range(1, 11):
                Item.objects.create(
                    seller=user,
                    title=f"Item {i}-{j}",
                    description=f"Sold by {username}",
                    price=j * 5,
                )


@api_view(["GET", "HEAD", "POST"])
@permission_classes([IsAuthenticatedOrReadOnly])
def item_list(request):
    if request.method == "POST":
        serializer = ItemSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(seller=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    items = Item.objects.order_by("-date_added", "-id")
    serializer = ItemSerializer(items, many=True)
    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([AllowAny])
def signup(request):
    serializer = SignupSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def current_user(request):
    return Response({"username": request.user.username})
