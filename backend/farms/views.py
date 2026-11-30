
from django.shortcuts import get_object_or_404
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import Device, Sensor, Reading
from .serializers import SensorBatchReadingSerializer


class SensorReadingView(APIView):

    def post(self, request):
        serializer = SensorBatchReadingSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        data = serializer.validated_data

        device = get_object_or_404(
            Device,
            device_id=data["device_id"]
        )

        readings = []

        sensor_values = {
            "temperature": data["temperature"],
            "humidity": data["humidity"]
        }

        for sensor_type, value in sensor_values.items():
            try:
                sensor = Sensor.objects.get(
                    device=device,
                    sensor_type__iexact=sensor_type,
                    is_active=True
                )
            except Sensor.DoesNotExist:
                return Response(
                    {"error": f"{sensor_type} sensor not registered."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            reading = Reading.objects.create(
                sensor=sensor,
                value=value
            )

            readings.append({
                "sensor": sensor.name,
                "value": reading.value,
                "unit": sensor.unit,
                "recorded_at": reading.recorded_at.isoformat()
            })

        device.is_online = True
        device.save(update_fields=["is_online"])

        return Response(
            {
                "message": "Readings received successfully.",
                "device_id": device.device_id,
                "readings": readings
            },
            status=status.HTTP_201_CREATED
        )

    def get(self, request):
        device_id = request.query_params.get("device_id")

        if not device_id:
            return Response(
                {"error": "device_id is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        device = get_object_or_404(
            Device,
            device_id=device_id
        )

        latest_readings = []

        for sensor in device.sensors.filter(is_active=True):
            reading = sensor.readings.first()

            if reading:
                latest_readings.append({
                    "sensor": sensor.name,
                    "sensor_type": sensor.sensor_type,
                    "value": reading.value,
                    "unit": sensor.unit,
                    "recorded_at": reading.recorded_at.isoformat()
                })

        return Response({
            "device_id": device.device_id,
            "readings": latest_readings
        })
