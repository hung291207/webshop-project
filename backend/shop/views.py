from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.http import require_safe

from .models import Item


@require_safe
def landing(request):
    return render(request, "shop/landing.html")


@require_safe
def item_list(request):
    items = Item.objects.order_by("-date_added", "-id").values(
        "id", "title", "description", "price", "date_added"
    )
    return JsonResponse(list(items), safe=False)
