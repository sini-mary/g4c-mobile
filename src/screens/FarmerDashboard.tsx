
import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import styles from "../styles/dashboardstyles";

const API_URL =
  "http://192.168.0.101:8000/api/readings/latest/?device_id=G4C-UNO-002";

type Reading = {
  sensor: string;
  sensor_type: string;
  value: number;
  unit: string;
  recorded_at: string;
};

export default function FarmerDashboard() {
  const [temperature, setTemperature] = useState<number | null>(null);
  const [humidity, setHumidity] = useState<number | null>(null);
  const [lastUpdate, setLastUpdate] = useState<string | null>(null);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReadings = async () => {
    try {
      console.log("Requesting API:", API_URL);

      const response = await fetch(API_URL);

      console.log("API status:", response.status);

      if (!response.ok) {
        throw new Error("Unable to retrieve sensor readings");
      }

      const data = await response.json();

   console.log("API readings received:", JSON.stringify(data.readings));

const readings: Reading[] = data.readings;

      const temp = readings.find(
        (item) => item.sensor_type === "temperature"
      );

      const hum = readings.find(
        (item) => item.sensor_type === "humidity"
      );

      if (!temp || !hum) {
        throw new Error("Sensor readings are incomplete");
      }

      setTemperature(temp.value);
      setHumidity(hum.value);

      const newestTimestamp = [temp.recorded_at, hum.recorded_at]
        .map((date) => new Date(date).getTime())
        .reduce((a, b) => Math.max(a, b));

      setLastUpdate(new Date(newestTimestamp).toLocaleTimeString());

      const age = Math.abs(Date.now() - newestTimestamp);

console.log("Reading age:", Math.round(age / 1000), "seconds");

setConnected(age <= 60000);
      console.log("Newest timestamp:", newestTimestamp);
console.log("Current time:", Date.now());
console.log("Reading age (ms):", age);
console.log("Reading age (seconds):", Math.round(age / 1000));
console.log("API timestamp:", temp.recorded_at);
console.log("Parsed timestamp:", new Date(newestTimestamp).toISOString());
console.log("Phone timestamp:", new Date().toISOString());
console.log("Age:", age);
    } catch (err) {
      setConnected(false);
      setError(
        err instanceof Error ? err.message : "Connection failed"
      );
    } finally {
      setLoading(false);
    }
  };

useEffect(() => {
  console.log("Dashboard mounted. Starting sensor refresh.");

  fetchReadings();

  const interval = setInterval(() => {
    console.log("Refreshing sensor readings...");
    fetchReadings();
  }, 5000);

  return () => {
    clearInterval(interval);
    console.log("Dashboard refresh stopped.");
  };
}, []);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F8F3" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>G4C</Text>
            <Text style={styles.subtitle}>SMART FARM</Text>
          </View>

          <View style={styles.demoBadge}>
            <Text style={styles.demoText}>PROTOTYPE</Text>
          </View>
        </View>

        <Text style={styles.welcome}>Farm overview</Text>
        <Text style={styles.muted}>
          Monitor your farm environment
        </Text>

        <View style={styles.farmCard}>
          <Text style={styles.farmLabel}>CURRENT FARM</Text>
          <Text style={styles.farmName}>Demonstration Farm</Text>
          <Text style={styles.farmLocation}>
            G4C Smart Farming Project
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Environmental readings
          </Text>
     <Text
  style={[
    styles.sampleLabel,
    { color: connected ? "#16A34A" : "#DC2626" },
  ]}
>
  {connected ? "LIVE" : "STALE / OFFLINE"}
</Text>
        </View>

        <View style={styles.sensorGrid}>
          <View style={styles.sensorCard}>
            <Text style={styles.sensorTitle}>Temperature</Text>
            <View style={styles.valueRow}>
              {loading && temperature === null ? (
                <ActivityIndicator />
              ) : (
                <>
                  <Text style={styles.sensorValue}>
                    {temperature !== null ? temperature.toFixed(1) : "--"}
                  </Text>
                  <Text style={styles.unit}>°C</Text>
                </>
              )}
            </View>
            <Text style={styles.description}>Air temperature</Text>
          </View>

          <View style={styles.sensorCard}>
            <Text style={styles.sensorTitle}>Humidity</Text>
            <View style={styles.valueRow}>
              {loading && humidity === null ? (
                <ActivityIndicator />
              ) : (
                <>
                  <Text style={styles.sensorValue}>
                    {humidity !== null ? humidity.toFixed(1) : "--"}
                  </Text>
                  <Text style={styles.unit}>%</Text>
                </>
              )}
            </View>
            <Text style={styles.description}>Relative humidity</Text>
          </View>
        </View>

        <View style={styles.deviceCard}>
          <View style={styles.deviceHeader}>
            <Text style={styles.sectionTitle}>Device information</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>
                {connected ? "ONLINE" : "OFFLINE"}
              </Text>
            </View>
          </View>

          <Text style={styles.deviceName}>DHT22 Sensor</Text>
          <Text style={styles.muted}>
            Temperature and humidity monitoring
          </Text>

          <View style={styles.divider} />

          <Text style={styles.detail}>
            Device ID: G4C-UNO-002
          </Text>
          <Text style={styles.detail}>
            Connection: {connected ? "Receiving recent data" : "No recent data"}
          </Text>
          <Text style={styles.detail}>
            Last update: {lastUpdate || "Waiting for data"}
          </Text>
          <Text style={styles.detail}>
            Refresh interval: 5 seconds
          </Text>

          {error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : null}
        </View>

        <Text style={styles.footer}>
          G4C Smart Farm · Monitoring prototype
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
