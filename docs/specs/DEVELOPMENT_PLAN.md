# DEVELOPMENT PLAN: Distrovis demo v3

## 1. ARCHITECTURE OVERVIEW

**Components:**
- **Backend:** Node.js 20 + Express.js, PostgreSQL 15 (AWS RDS), Redis 7 (caching), Dockerized, deployed on AWS ECS Fargate, exposed via AWS API Gateway.
- **Frontend:** React 18 (TypeScript), Dockerized, consumes backend REST API.
- **Infrastructure:** Docker Compose for local orchestration, .env for config, run.sh for startup, healthchecks on all services.
- **Shared:** TypeScript interfaces for data contracts, shared config, and utility functions.

**Models (from SPEC.md):**
- Planta, CentroDistribucion, Orden, OrdenCreate, KPI (with exact fields/types as specified).

**APIs (from SPEC.md):**
- `GET /api/kpis` → KPI summary
- `GET /api/ordenes` → List of Orden
- `POST /api/ordenes` → Create Orden
- `GET /api/plantas` → List of Planta
- `GET /api/centros` → List of CentroDistribucion

**Folder Structure:**
```
project-root/
├── frontend/
│   ├── src/
│   └── Dockerfile
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts
│       ├── server.ts
│       ├── routes/
│       ├── controllers/
│       ├── models/
│       ├── db/
│       ├── middlewares/
│       └── utils/
├── docs/
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .dockerignore
├── run.sh
└── README.md
```

**Key Patterns:**
- Strict separation of concerns: shared types/config in one place, backend and frontend modularized.
- All environment variables validated on startup.
- Healthcheck endpoints on all services.
- Structured logging (JSON).
- DB schema defined in SQL file, with indexes.
- Dockerfiles are multi-stage, non-root user, correct build context.
- No authentication or user management (per scope).
- No test files (per scope).

---

## 2. ACCEPTANCE CRITERIA

1. **End-to-end startup:** After `./run.sh`, all services are healthy, and the dashboard is accessible at the printed URL. All API endpoints respond as per SPEC.md.
2. **Data contracts enforced:** All API responses and requests strictly match the interfaces in SPEC.md, with no extra or missing fields.
3. **Functional dashboard:** The frontend displays KPIs, trend/volume charts, paginated order table, and new order form, all powered by live backend data, with filters and error/loading states as described in the requirements.

---

## TEAM SCOPE (MANDATORY — PARSED BY THE PIPELINE)

- **Role:** role-tl (technical_lead)
- **Role:** role-be (backend_developer)
- **Role:** role-fe (frontend_developer)
- **Role:** role-devops (devops_support)

---

## 3. EXECUTABLE ITEMS

---

### ITEM 1: Foundation — shared types, interfaces, DB schemas, config

**Goal:**  
Create all shared code and configuration that other items will import.  
Includes: TypeScript interfaces for Planta, CentroDistribucion, Orden, OrdenCreate, KPI; shared config and utility functions; PostgreSQL schema with indexes; backend config and DB connection logic.

**Files to create:**
- shared/types.ts (create) — All TypeScript interfaces: Planta, CentroDistribucion, Orden, OrdenCreate, KPI (as per SPEC.md).
- shared/config.ts (create) — Shared constants, environment variable validation logic (for both backend and frontend).
- shared/utils.ts (create) — Shared utility functions (e.g., date formatting, error helpers).
- backend/src/models/Planta.ts (create) — Planta interface (export interface Planta).
- backend/src/models/CentroDistribucion.ts (create) — CentroDistribucion interface.
- backend/src/models/Orden.ts (create) — Orden interface.
- backend/src/models/OrdenCreate.ts (create) — OrdenCreate interface.
- backend/src/models/KPI.ts (create) — KPI interface.
- backend/src/db/schema.sql (create) — Complete PostgreSQL schema: tables for plantas, centros, ordenes; all indexes and foreign keys as per data contracts.
- backend/src/db/index.ts (create) — PostgreSQL connection pool setup using `pg`, with env var validation.
- backend/src/db/redis.ts (create) — Redis connection setup using `ioredis`, with env var validation.
- backend/src/middlewares/errorHandler.ts (create) — Express error handling middleware (structured error responses).
- backend/src/middlewares/cors.ts (create) — CORS middleware configuration.
- backend/src/utils/validate.ts (create) — Request validation helpers (e.g., Joi/Zod schemas for OrdenCreate).

**Dependencies:** None

**Validation:**  
- Run `tsc` in backend and shared folders: no type errors.
- Run `psql < backend/src/db/schema.sql` on a fresh DB: all tables and indexes created successfully.
- All environment variables required for DB and Redis are validated on startup.

**Role:** role-tl (technical_lead)

---

### ITEM 2: Backend — Express API: KPIs, Ordenes, Plantas, Centros

**Goal:**  
Implement all backend API endpoints as per SPEC.md, using the shared models and config from Item 1.  
Endpoints:
- `GET /api/kpis` — Return KPI summary.
- `GET /api/ordenes` — Return list of Orden.
- `POST /api/ordenes` — Create new Orden.
- `GET /api/plantas` — Return list of Planta.
- `GET /api/centros` — Return list of CentroDistribucion.
- `GET /health` — Healthcheck endpoint.

**Files to create:**
- backend/src/index.ts (create) — Express app entry point: imports config, sets up middleware, registers all routes, error handler, and healthcheck.
- backend/src/server.ts (create) — HTTP server bootstrap: starts Express app on configured port, logs startup.
- backend/src/routes/kpiRoutes.ts (create) — Router for `/api/kpis`.
- backend/src/routes/ordenRoutes.ts (create) — Router for `/api/ordenes` (GET, POST).
- backend/src/routes/plantaRoutes.ts (create) — Router for `/api/plantas`.
- backend/src/routes/centroRoutes.ts (create) — Router for `/api/centros`.
- backend/src/controllers/kpiController.ts (create) — KPI business logic: queries DB, aggregates metrics.
- backend/src/controllers/ordenController.ts (create) — Orden business logic: list, create, validate.
- backend/src/controllers/plantaController.ts (create) — Planta business logic: list.
- backend/src/controllers/centroController.ts (create) — CentroDistribucion business logic: list.
- backend/Dockerfile (create) — Multi-stage build, non-root user, exposes backend port, CMD: `node dist/server.js`.
- backend/package.json (create) — All dependencies (express, pg, ioredis, dotenv, cors, body-parser, typescript, etc.), scripts for build/start/dev.
- backend/tsconfig.json (create) — TypeScript config (strict mode, outDir: dist).

**Dependencies:** Item 1

**Validation:**  
- Run `docker build -t distrovis-backend ./backend` and `docker run -p 8080:8080 distrovis-backend`: service starts, `/health` returns status.
- All API endpoints respond with correct schemas (use curl or Postman).
- Structured logs are output on requests and errors.

**Role:** role-be (backend_developer)

---

### ITEM 3: Frontend — React App: Dashboard, KPIs, Orden Table, Form

**Goal:**  
Implement the full React frontend as per SPEC.md and requirements:
- Dashboard view with 4 KPI cards, trend and volume charts, paginated order table, new order form, filters, and theme switcher.
- All state managed via hooks; API clients for all endpoints.
- Responsive layout and error/loading states.

**Files to create:**
- frontend/src/main.tsx (create) — React app entry point.
- frontend/src/App.tsx (create) — Root component: layout, routing, theme provider.
- frontend/src/api/kpiApi.ts (create) — API client for KPIs.
- frontend/src/api/ordenApi.ts (create) — API client for Ordenes.
- frontend/src/api/plantaApi.ts (create) — API client for Plantas.
- frontend/src/api/centroApi.ts (create) — API client for Centros.
- frontend/src/hooks/useKpis.ts (create) — KPI state hook.
- frontend/src/hooks/useOrdenes.ts (create) — Ordenes state hook.
- frontend/src/hooks/usePlantas.ts (create) — Plantas state hook.
- frontend/src/hooks/useCentros.ts (create) — Centros state hook.
- frontend/src/types/Planta.ts (create) — Planta interface.
- frontend/src/types/CentroDistribucion.ts (create) — CentroDistribucion interface.
- frontend/src/types/Orden.ts (create) — Orden interface.
- frontend/src/types/OrdenCreate.ts (create) — OrdenCreate interface.
- frontend/src/types/KPI.ts (create) — KPI interface.
- frontend/src/components/Dashboard.tsx (create) — Main dashboard view.
- frontend/src/components/OrdenTable.tsx (create) — Paginated order table.
- frontend/src/components/OrdenForm.tsx (create) — New order form with validation.
- frontend/src/components/KpiCards.tsx (create) — 4 KPI summary cards.
- frontend/src/components/PlantaSelect.tsx (create) — Planta dropdown filter.
- frontend/src/components/CentroSelect.tsx (create) — Centro dropdown filter.
- frontend/src/styles/main.css (create) — Global styles, theme support.
- frontend/public/index.html (create) — HTML entry point.
- frontend/Dockerfile (create) — Multi-stage build (Node → Nginx), exposes frontend port, ARG for API URL.
- frontend/package.json (create) — All dependencies (react, typescript, etc.), scripts for build/start/dev.
- frontend/tsconfig.json (create) — TypeScript config (strict mode).

**Dependencies:** Item 1

**Validation:**  
- Run `docker build -t distrovis-frontend ./frontend` and `docker run -p 3000:80 distrovis-frontend`: app loads at localhost:3000.
- All dashboard features work: KPIs, charts, table, filters, form, theme switcher.
- All API calls succeed and data matches backend.

**Role:** role-fe (frontend_developer)

---

### ITEM 4: Infrastructure & Deployment

**Goal:**  
Complete Docker orchestration for local development and deployment.  
Includes: docker-compose.yml with all services, healthchecks, depends_on, .env.example, .gitignore, .dockerignore, run.sh for startup, README.md for documentation, docs/architecture.md for diagrams and component descriptions.

**Files to create:**
- docker-compose.yml (create) — Defines backend, frontend, postgres, redis; healthchecks on all; correct build contexts; depends_on with service_healthy.
- .env.example (create) — All environment variables with descriptions and example values.
- .gitignore (create) — Exclude node_modules, dist, .env, *.log, .DS_Store, etc.
- .dockerignore (create) — Exclude node_modules, .git, dist, *.log, etc.
- run.sh (create) — Checks Docker, builds images, starts services, waits for health, prints access URL.
- README.md (create) — Prerequisites, setup, run instructions, endpoints, troubleshooting.
- docs/architecture.md (create) — System diagram, component descriptions, deployment flow.

**Dependencies:** Items 1, 2, 3

**Validation:**  
- Run `./run.sh` from project root: all services build and start, healthchecks pass, dashboard accessible at printed URL, all endpoints respond as expected.

**Role:** role-devops (devops_support)

---