from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView

from shop import views


urlpatterns = [
    path("", views.landing, name="landing"),
    path("api/items/", views.item_list, name="item-list"),
    path("api/items/<int:item_id>/cart/", views.add_to_cart, name="add-to-cart"),
    path("api/cart/", views.cart_list, name="cart-list"),
    path("api/signup/", views.signup, name="signup"),
    path("api/auth/token/", TokenObtainPairView.as_view(), name="token-obtain-pair"),
    path("api/users/me/", views.current_user, name="current-user"),
]
