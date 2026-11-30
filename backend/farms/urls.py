from django.urls import path
from .views import SensorReadingView

urlpatterns = [
    path("readings/", SensorReadingView.as_view(), name="sensor-readings"),
    path(
        "readings/latest/",
        SensorReadingView.as_view(),
        name="latest-readings"
    ),
]