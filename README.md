# EcoTrack Wales 🌿

> **Environmental intelligence for a changing Wales.**

EcoTrack Wales is a full-stack TypeScript portfolio project that turns distributed environmental sensor readings into an operational dashboard for monitoring, triage and decision support.

It is deliberately designed as a **small real product**, not a CRUD tutorial. The system models a realistic workflow:

**Sensors → readings → scoring → alerts → analytics → human decision**

### Demo

The frontend includes a polished synthetic-data demo so the dashboard can run without a database.

> **Data disclaimer:** all environmental readings in this repository are synthetic and are not official Welsh Government data.

---

## What this demonstrates

- TypeScript across frontend, backend and shared domain models
- Next.js App Router + React
- Express REST API
- PostgreSQL + Prisma schema
- API validation with Zod
- Sensor and environmental domain modelling
- Alert severity classification
- Analytics aggregation
- Responsive dashboard UI
- Docker-ready local database
- Clean monorepo structure
- GitHub Actions CI
- Production-minded architecture

## Architecture

```text
                     ┌─────────────────────────────┐
                     │       Next.js / React       │
                     │   Dashboard + Visualisation │
                     └──────────────┬──────────────┘
                                    │ REST / JSON
                                    ▼
                     ┌─────────────────────────────┐
                     │      Express / TypeScript   │
                     │ Auth · Sensors · Alerts     │
                     │ Analytics · Insights        │
                     └──────────────┬──────────────┘
                                    │ Prisma
                                    ▼
                     ┌─────────────────────────────┐
                     │       PostgreSQL             │
                     │ Sensors · Readings · Alerts │
                     └─────────────────────────────┘
```

## Project structure

```text
ecotrack-wales/
├── apps/
│   ├── web/                  # Next.js frontend
│   └── api/                  # Express API
├── packages/
│   └── shared/               # Shared TypeScript domain types
├── prisma/
│   ├── schema.prisma         # Database model
│   └── seed.ts               # Demo seed
├── docs/
│   └── ARCHITECTURE.md
├── .github/workflows/        # CI
├── docker-compose.yml
└── package.json
```

## Run it

### 1. Requirements

- Node.js 20+
- npm 10+
- Docker Desktop (recommended for PostgreSQL)

### 2. Install

```bash
npm install
```

### 3. Configure

```bash
cp .env.example .env
```

### 4. Start PostgreSQL

```bash
docker compose up -d
```

### 5. Generate Prisma client and create tables

```bash
npm run db:generate
npm run db:push
```

### 6. Start the platform

```bash
npm run dev
```

Open:

- http://localhost:3000 — dashboard
- http://localhost:4000/health — API health
- http://localhost:4000/api/sensors — sensor API
- http://localhost:4000/api/alerts — alert API
- http://localhost:4000/api/analytics/summary — analytics API

### Optional seed

```bash
npm run db:seed
```

---

## API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Service health |
| GET | `/api/sensors` | List sensors |
| GET | `/api/sensors/:id` | Sensor detail |
| GET | `/api/alerts` | Active alerts |
| GET | `/api/analytics/summary` | Dashboard metrics |
| POST | `/api/insights` | Generate a rule-based insight |

Example:

```bash
curl http://localhost:4000/api/analytics/summary
```

---

## Engineering decisions

### Why TypeScript everywhere?

Shared domain types reduce the chance of the frontend and backend disagreeing about objects such as `Sensor`, `Alert` and `EnvironmentalReading`.

### Why PostgreSQL?

The domain is relational: sensors have many readings, readings belong to sensors, and alerts reference sensors. PostgreSQL is a strong default and leaves room for PostGIS later.

### Why split web and API?

The separation makes the API independently deployable and allows other clients — mobile, internal tools or scheduled workers — to consume the same domain services.

### How would this scale?

The next architectural steps would be:

1. ingest events through a queue
2. process readings asynchronously
3. use Redis for hot dashboard aggregates
4. partition high-volume readings by time
5. introduce PostGIS for spatial queries
6. use WebSockets/SSE for live updates
7. add structured logging and distributed tracing

See `docs/ARCHITECTURE.md`.

---

## Portfolio positioning

A good CV description:

> **EcoTrack Wales — Full-Stack Environmental Intelligence Platform**  
> Designed and implemented a TypeScript monorepo with a Next.js dashboard, Express REST API and PostgreSQL/Prisma persistence layer. Built sensor-domain modelling, environmental severity scoring, alert workflows and analytics visualisation with a responsive operational UI.

### Strong interview questions this project supports

- How would you ingest 50,000 sensor events per minute?
- How would you prevent duplicate events?
- Where should alert rules run?
- What should be cached?
- How would you add geospatial search?
- How would you secure the API?
- How would you test the scoring engine?
- How would you implement real-time dashboard updates?
- Why PostgreSQL instead of MongoDB?
- How would you deploy this architecture?

---

## Roadmap

- [ ] PostGIS spatial analysis
- [ ] WebSocket live sensor feed
- [ ] OAuth/OIDC authentication
- [ ] Role-based access control
- [ ] Redis caching
- [ ] Background alert worker
- [ ] Email notifications
- [ ] PDF/CSV reporting
- [ ] Automated unit/integration tests
- [ ] Production observability
- [ ] Cloud deployment

## Licence

MIT.
