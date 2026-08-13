export type Severity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface Sensor {
  id: string;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
  active: boolean;
}

export interface EnvironmentalReading {
  airQuality: number;
  temperature: number;
  humidity: number;
  co2: number;
  pm25: number;
  recordedAt: string;
}

export interface Alert {
  id: string;
  title: string;
  severity: Severity;
  sensorId: string;
  resolved: boolean;
}

export function severityFromAqi(aqi: number): Severity {
  if (aqi >= 151) return "CRITICAL";
  if (aqi >= 101) return "HIGH";
  if (aqi >= 51) return "MEDIUM";
  return "LOW";
}
