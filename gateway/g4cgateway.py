
import serial
import requests
import time

# G4C device configuration
PORT = "COM3"
BAUD_RATE = 9600
DEVICE_ID = "G4C-UNO-002"

API_URL = "http://127.0.0.1:8000/api/readings/"

print("Starting G4C UNO 002 gateway...")

arduino = None

try:
    arduino = serial.Serial(PORT, BAUD_RATE, timeout=3)
    print("Connected to Arduino on", PORT)

    # Allow Arduino to restart after serial connection
    time.sleep(2)

    while True:
        line = arduino.readline().decode(
            "utf-8", errors="replace"
        ).strip()

        if not line:
            continue

        print("Arduino:", line)

        if not line.startswith("DATA,"):
            continue

        parts = line.split(",")

        if len(parts) != 3:
            print("Invalid sensor data")
            continue

        temperature = float(parts[1])
        humidity = float(parts[2])

        payload = {
            "device_id": DEVICE_ID,
            "temperature": temperature,
            "humidity": humidity
        }

        response = requests.post(
            API_URL,
            json=payload,
            timeout=10
        )

        if response.status_code == 201:
            print("SUCCESS: Readings sent to Django")
            print("Temperature:", temperature, "°C")
            print("Humidity:", humidity, "%")
        else:
            print("API ERROR:", response.status_code)
            print(response.text)

except KeyboardInterrupt:
    print("G4C gateway stopped.")

except Exception as error:
    print("Gateway error:", error)

finally:
    if arduino and arduino.is_open:
        arduino.close()
