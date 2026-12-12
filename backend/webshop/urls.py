from django.urls import path

from shop import views


urlpatterns = [
    path("", views.landing, name="landing"),
    path("api/items/", views.item_list, name="item-list"),
    path("api/signup/", views.signup, name="signup"),
]
