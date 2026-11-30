from django.contrib import admin
from .models import Farm, Device, Sensor, Reading

admin.site.register(Farm)
admin.site.register(Device)
admin.site.register(Sensor)
admin.site.register(Reading)