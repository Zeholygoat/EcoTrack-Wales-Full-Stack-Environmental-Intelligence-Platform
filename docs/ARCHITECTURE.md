# EcoTrack Wales — Architecture Notes

## Domain model

### Sensor

Represents a physical or logical monitoring device.

### Reading

A time-series environmental observation produced by a sensor.

### Alert

A decision-support event generated when a reading or system condition crosses a threshold.

### User

Represents a dashboard user and future owner of audit actions.

## Current request flow

```text
Browser
  |
  | GET /api/analytics/summary
  v
Express route
  |
  v
Domain/service logic
  |
  v
Repository / Prisma
  |
  v
PostgreSQL
```

The current demo frontend can operate against deterministic synthetic data so that the repository remains easy to preview.

## Scaling path

### Sensor ingestion

At small scale, HTTP ingestion is enough. At larger scale:

```text
Sensors
  ↓
API Gateway
  ↓
Message Broker
  ↓
Ingestion Workers
  ↓
PostgreSQL / Time-series storage
```

The dashboard should consume pre-aggregated data instead of scanning millions of raw readings on every request.

### Geospatial layer

PostGIS would add:

- bounding-box queries
- nearest-sensor lookup
- polygon intersection
- regional aggregation
- spatial alert zones

This is particularly relevant for environmental and public-sector use cases.

### Reliability

A production version would add:

- request IDs
- structured JSON logs
- health/readiness endpoints
- rate limiting
- retry policies
- idempotency keys for ingestion
- database connection pooling
- metrics and tracing

### Security

A production deployment should include:

- OIDC authentication
- short-lived access tokens
- role-based authorisation
- input validation
- secure HTTP headers
- secrets stored outside source control
- audit logging for operational actions
