from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    DocumentViewSet,
    ActionItemViewSet,
    extract_actions,
)

router = DefaultRouter()
router.register(r"documents", DocumentViewSet, basename="document")
router.register(r"action-items", ActionItemViewSet, basename="action-item")

urlpatterns = [
    path("", include(router.urls)),
    path("extract-actions/", extract_actions),
]