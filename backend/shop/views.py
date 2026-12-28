from django.contrib.auth.models import User
from django.db import transaction
from django.shortcuts import get_object_or_404, redirect, render
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.response import Response

from .models import CartItem, Item
from .serializers import ItemSerializer, PasswordChangeSerializer, PriceSerializer, SignupSerializer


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

    items = Item.objects.filter(buyer=None).select_related("seller").order_by("-date_added", "-id")
    search = request.query_params.get("search", "").strip()
    if search:
        items = items.filter(title__icontains=search)
    serializer = ItemSerializer(items, many=True)
    return Response(serializer.data)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def edit_price(request, item_id):
    serializer = PriceSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    price = serializer.validated_data["price"]
    updated = Item.objects.filter(id=item_id, seller=request.user, buyer=None).update(price=price)
    if not updated:
        return Response({"detail": "Listing not found or already sold."}, status=status.HTTP_404_NOT_FOUND)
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


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def change_password(request):
    serializer = PasswordChangeSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    passwords = serializer.validated_data
    if not request.user.check_password(passwords["old_password"]):
        return Response({"detail": "Incorrect old password."}, status=status.HTTP_400_BAD_REQUEST)

    request.user.set_password(passwords["new_password"])
    request.user.save(update_fields=["password"])
    return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def inventory(request):
    items = Item.objects.select_related("seller").order_by("-date_added", "-id")
    listings = items.filter(seller=request.user)
    return Response({
        "on_sale": ItemSerializer(listings.filter(buyer=None), many=True).data,
        "sold": ItemSerializer(listings.filter(buyer__isnull=False), many=True).data,
        "purchased": ItemSerializer(items.filter(buyer=request.user), many=True).data,
    })


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def cart_list(request):
    items = Item.objects.filter(cartitem__buyer=request.user).select_related("seller").order_by("id")
    return Response(ItemSerializer(items, many=True).data)


@api_view(["POST", "DELETE"])
@permission_classes([IsAuthenticated])
def cart_item(request, item_id):
    if request.method == "DELETE":
        CartItem.objects.filter(buyer=request.user, item_id=item_id).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    item = get_object_or_404(Item, id=item_id, buyer=None)
    if item.seller_id == request.user.id:
        return Response({"detail": "You cannot add your own item."}, status=status.HTTP_400_BAD_REQUEST)

    _, created = CartItem.objects.get_or_create(buyer=request.user, item=item)
    response_status = status.HTTP_201_CREATED if created else status.HTTP_200_OK
    return Response(ItemSerializer(item).data, status=response_status)
