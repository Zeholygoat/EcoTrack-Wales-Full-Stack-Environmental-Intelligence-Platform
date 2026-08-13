import express from "express";
import cors from "cors";
import { z } from "zod";

const app = express();
app.use(cors());
app.use(express.json());

const sensors = [
  { id: "CD-01", name: "Cardiff Bay", region: "South Wales", latitude: 51.46, longitude: -3.16, active: true },
  { id: "SW-02", name: "Swansea", region: "South Wales", latitude: 51.62, longitude: -3.94, active: true },
  { id: "WR-07", name: "Wrexham", region: "North Wales", latitude: 53.05, longitude: -2.99, active: true },
  { id: "AB-04", name: "Aberystwyth", region: "West Wales", latitude: 52.41, longitude: -4.08, active: true }
];

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "ecotrack-api", timestamp: new Date().toISOString() });
});

app.get("/api/sensors", (_req, res) => {
  res.json({ data: sensors, count: sensors.length });
});

app.get("/api/sensors/:id", (req, res) => {
  const sensor = sensors.find((item) => item.id === req.params.id);
  if (!sensor) return res.status(404).json({ error: "Sensor not found" });
  return res.json({ data: sensor });
});

app.get("/api/alerts", (_req, res) => {
  res.json({
    data: [
      { id: "A-100", title: "Elevated air pollution", severity: "HIGH", sensorId: "WR-07", resolved: false },
      { id: "A-101", title: "Temperature threshold", severity: "MEDIUM", sensorId: "SW-02", resolved: false },
      { id: "A-102", title: "Sensor maintenance due", severity: "LOW", sensorId: "CD-01", resolved: false }
    ]
  });
});

app.get("/api/analytics/summary", (_req, res) => {
  res.json({
    data: {
      aqi: 42,
      temperature: 14.2,
      humidity: 68,
      co2: 412,
      onlineSensors: 51,
      totalSensors: 54,
      trend: [38, 44, 41, 52, 47, 36, 42]
    }
  });
});

const insightSchema = z.object({
  metric: z.enum(["air_quality", "temperature", "humidity", "co2"]),
  value: z.number(),
  region: z.string().min(2)
});

app.post("/api/insights", (req, res) => {
  const parsed = insightSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid request", details: parsed.error.flatten() });
  }

  const { metric, value, region } = parsed.data;
  const elevated = value > 60;

  return res.json({
    data: {
      region,
      metric,
      summary: `The ${metric.replace("_", " ")} reading is ${elevated ? "elevated" : "within the expected range"}.`,
      recommendation: elevated
        ? "Review local contributing factors and compare against adjacent sensors."
        : "Continue monitoring for trend changes."
    }
  });
});

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`EcoTrack API running on http://localhost:${port}`));
