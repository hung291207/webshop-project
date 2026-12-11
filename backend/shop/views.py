from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Item
from .serializers import ItemSerializer


def landing(request):
    return render(request, "shop/landing.html")


@api_view(["GET", "HEAD"])
def item_list(request):
    items = Item.objects.order_by("-date_added", "-id")
    serializer = ItemSerializer(items, many=True)
    return Response(serializer.data)
