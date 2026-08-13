"use client";

import { useMemo, useState } from "react";

type Range = "24H" | "7D" | "30D";

const sensors = [
  { x: 39, y: 32, name: "Cardiff Bay", value: 42, status: "normal" },
  { x: 47, y: 46, name: "Swansea", value: 56, status: "warning" },
  { x: 29, y: 57, name: "Carmarthen", value: 31, status: "normal" },
  { x: 61, y: 62, name: "Brecon", value: 48, status: "normal" },
  { x: 70, y: 34, name: "Wrexham", value: 71, status: "danger" },
  { x: 56, y: 23, name: "Aberystwyth", value: 35, status: "normal" },
  { x: 37, y: 73, name: "Pembrokeshire", value: 29, status: "normal" },
  { x: 75, y: 52, name: "Powys", value: 46, status: "normal" }
];

const series: Record<Range, number[]> = {
  "24H": [31, 35, 39, 45, 42, 48, 44, 39, 41, 46, 42, 38],
  "7D": [38, 44, 41, 52, 47, 36, 42],
  "30D": [57, 53, 50, 48, 52, 49, 46, 44, 42, 41, 43, 40]
};

export default function Dashboard() {
  const [range, setRange] = useState<Range>("7D");
  const [live, setLive] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);

  const insight = useMemo(() => {
    if (range === "24H") return "Conditions have remained broadly stable over the last 24 hours, with a short-lived urban spike.";
    if (range === "30D") return "The 30-day pattern suggests gradual improvement, although two northern clusters remain elevated.";
    return "Most readings are healthy. Wrexham is trending upward and should be reviewed against local traffic and weather events.";
  }, [range]);

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand"><div className="logo">⌁</div><div>EcoTrack<span>Wales</span></div></div>
        <div className="top-actions">
          <div className="badge">{live ? "● Live monitoring" : "○ Monitoring paused"}</div>
          <div className="avatar">SW</div>
        </div>
      </header>

      <div className="shell">
        <section className="hero">
          <div>
            <div className="eyebrow">Environmental intelligence</div>
            <h1>See what is happening<br />across Wales.</h1>
            <p className="subtitle">A decision-support dashboard that transforms distributed environmental readings into a single operational picture. This demo uses synthetic data.</p>
          </div>
          <div className="controls">
            {(["24H", "7D", "30D"] as Range[]).map((item) => (
              <button key={item} className={`btn ${range === item ? "primary" : ""}`} onClick={() => setRange(item)}>{item}</button>
            ))}
            <button className="btn" onClick={() => setLive((value) => !value)}>{live ? "Pause" : "Resume"}</button>
          </div>
        </section>

        <section className="grid">
          <Metric label="Air Quality Index" value="42" delta="↓ 8% vs last week" />
          <Metric label="Temperature" value="14.2°C" delta="↑ 0.7°C today" />
          <Metric label="Humidity" value="68%" delta="Within normal range" />
          <Metric label="CO₂" value="412 ppm" delta="↓ 3% vs baseline" />
        </section>

        <section className="layout">
          <div className="card map">
            <div className="section-title"><h2>Sensor network</h2><span>51 / 54 online</span></div>
            {sensors.map((sensor) => (
              <button
                key={sensor.name}
                aria-label={`${sensor.name} AQI ${sensor.value}`}
                className={`dot ${sensor.status === "warning" ? "warn" : sensor.status === "danger" ? "danger" : ""}`}
                style={{ left: `${sensor.x}%`, top: `${sensor.y}%` }}
                onClick={() => setSelected(sensor.name)}
              />
            ))}
            <div className="map-label">{selected ? `Selected: ${selected}` : "Synthetic sensor network · select a point"}</div>
          </div>

          <div className="card">
            <div className="section-title"><h2>Priority alerts</h2><span>3 active</span></div>
            <div className="alerts">
              <Alert severity="high" title="Elevated air pollution" location="Wrexham · 7 min ago" />
              <Alert severity="medium" title="Temperature threshold" location="Swansea · 19 min ago" />
              <Alert severity="" title="Sensor maintenance due" location="Cardiff Bay · 41 min ago" />
            </div>
          </div>
        </section>

        <section className="layout">
          <div className="card">
            <div className="section-title"><h2>Air quality trend</h2><span>{range} · AQI</span></div>
            <div className="chart">
              {series[range].map((value, index) => (
                <div key={`${range}-${index}`} className="bar" title={`${value} AQI`} style={{ height: `${Math.max(18, value * 1.55)}%` }} />
              ))}
            </div>
          </div>

          <div className="card">
            <div className="section-title"><h2>Environmental brief</h2><span>Rule-based demo</span></div>
            <p style={{ color: "var(--muted)", lineHeight: 1.7, fontSize: 13 }}>{insight}</p>
            <div className="insight">
              <div className="insight-label">RECOMMENDATION</div>
              <p>Review the northern cluster and compare readings against adjacent sensors before escalating.</p>
            </div>
          </div>
        </section>

        <section className="card" style={{ marginTop: 14 }}>
          <div className="section-title"><h2>Engineering signal</h2><span>What the project demonstrates</span></div>
          <div className="grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            <Signal title="Type-safe frontend" text="React + TypeScript components and explicit domain models." />
            <Signal title="API-first architecture" text="Express endpoints separate transport concerns from the dashboard." />
            <Signal title="Production thinking" text="Persistence, alerts, validation and deployment are considered from the start." />
          </div>
        </section>
      </div>

      <footer className="footer">EcoTrack Wales · Synthetic demo data · Full-stack TypeScript portfolio project</footer>
    </main>
  );
}

function Metric({ label, value, delta }: { label: string; value: string; delta: string }) {
  return <div className="card"><div className="metric-label">{label}</div><div className="metric">{value}</div><div className="delta">{delta}</div></div>;
}

function Alert({ severity, title, location }: { severity: string; title: string; location: string }) {
  return <div className="alert"><div className={`severity ${severity}`} /><div><strong>{title}</strong><small>{location}</small></div></div>;
}

function Signal({ title, text }: { title: string; text: string }) {
  return <div className="card" style={{ padding: 14 }}><strong style={{ fontSize: 13 }}>{title}</strong><p style={{ color: "var(--muted)", fontSize: 12, lineHeight: 1.5 }}>{text}</p></div>;
}
