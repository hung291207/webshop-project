from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView

from shop import views


urlpatterns = [
    path("", views.landing, name="landing"),
    path("api/items/", views.item_list, name="item-list"),
    path("api/items/<int:item_id>/price/", views.edit_price, name="edit-price"),
    path("api/items/<int:item_id>/cart/", views.cart_item, name="cart-item"),
    path("api/cart/", views.cart_list, name="cart-list"),
    path("api/cart/pay/", views.pay, name="pay"),
    path("api/signup/", views.signup, name="signup"),
    path("api/auth/token/", TokenObtainPairView.as_view(), name="token-obtain-pair"),
    path("api/users/me/", views.current_user, name="current-user"),
    path("api/users/me/items/", views.inventory, name="inventory"),
    path("api/users/me/password/", views.change_password, name="change-password"),
]
