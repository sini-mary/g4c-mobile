
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8F3",
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 35,
  },
  brand: {
    fontSize: 30,
    fontWeight: "800",
    color: "#245C38",
  },
  subtitle: {
    fontSize: 11,
    letterSpacing: 3,
    color: "#66816D",
  },
  demoBadge: {
    backgroundColor: "#E5EEDB",
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
  },
  demoText: {
    color: "#376B42",
    fontSize: 11,
    fontWeight: "700",
  },
  welcome: {
    fontSize: 27,
    fontWeight: "700",
    color: "#203A29",
  },
  muted: {
    color: "#78877B",
    fontSize: 13,
    marginTop: 6,
  },
  farmCard: {
    backgroundColor: "#245C38",
    padding: 22,
    borderRadius: 18,
    marginTop: 25,
    marginBottom: 30,
  },
  farmLabel: {
    color: "#C8DDC9",
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: "700",
  },
  farmName: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "700",
    marginTop: 12,
  },
  farmLocation: {
    color: "#D6E7D7",
    fontSize: 13,
    marginTop: 6,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#263D2C",
  },
  sampleLabel: {
    fontSize: 9,
    fontWeight: "700",
    color: "#9A7130",
  },
  sensorGrid: {
    flexDirection: "row",
    gap: 12,
  },
  sensorCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    minHeight: 140,
  },
  sensorTitle: {
    fontSize: 13,
    color: "#657568",
    fontWeight: "600",
  },
  valueRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: 17,
  },
  sensorValue: {
    fontSize: 29,
    fontWeight: "700",
    color: "#245C38",
  },
  unit: {
    fontSize: 15,
    color: "#54715B",
    marginLeft: 3,
  },
  description: {
    fontSize: 11,
    color: "#879289",
    marginTop: 9,
  },
  deviceCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginTop: 25,
  },
  deviceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusBadge: {
    backgroundColor: "#E5EEDB",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    color: "#376B42",
    fontWeight: "700",
  },
  deviceName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#263D2C",
    marginTop: 18,
  },
  divider: {
    height: 1,
    backgroundColor: "#E9EEE8",
    marginVertical: 16,
  },
  detail: {
    fontSize: 12,
    color: "#68766B",
    marginBottom: 9,
  },
  errorText: {
    color: "#B33A3A",
    fontSize: 12,
    marginTop: 8,
  },
  footer: {
    textAlign: "center",
    color: "#929C93",
    fontSize: 11,
    marginTop: 30,
  },
});

export default styles;
