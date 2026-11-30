
from rest_framework import serializers


class SensorBatchReadingSerializer(serializers.Serializer):
    device_id = serializers.CharField(max_length=100)
    temperature = serializers.FloatField()
    humidity = serializers.FloatField()

    def validate_humidity(self, value):
        if not 0 <= value <= 100:
            raise serializers.ValidationError(
                "Humidity must be between 0 and 100."
            )
        return value
