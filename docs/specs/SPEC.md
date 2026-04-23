# SPEC.md

## 1. TECHNOLOGY STACK

- **Backend**
  - Node.js v20.11.1
  - Express.js v4.18.2
  - PostgreSQL v15 (AWS RDS)
  - Redis v7 (for caching)
- **Frontend**
  - React v18.2.0
  - TypeScript v5.3.3
- **Infrastructure**
  - Docker v24
  - docker-compose v2.24
  - AWS ECS Fargate (container orchestration)
  - AWS API Gateway (REST API exposure)
  - AWS SQS (eventual integration for async events)
  - AWS RDS PostgreSQL (managed DB)
- **Other**
  - dotenv v16.4.5 (env var management)
  - pg v8.11.3 (PostgreSQL client for Node.js)
  - ioredis v5.4.1 (Redis client)
  - cors v2.8.5 (CORS middleware)
  - body-parser v1.20.2 (Express body parsing)

---

## 2. DATA CONTRACTS

### Backend (TypeScript interfaces)

```typescript
// src/models/Planta.ts
export interface Planta {
  id: number;
  nombre: string;
  ubicacion: string;
}

// src/models/CentroDistribucion.ts
export interface CentroDistribucion {
  id: number;
  nombre: string;
  ubicacion: string;
}

// src/models/Orden.ts
export interface Orden {
  id: number;
  planta_id: number;
  centro_id: number;
  producto: string;
  cantidad: number;
  fecha_creacion: string; // ISO 8601 date string
  estado: string;
}

// src/models/OrdenCreate.ts
export interface OrdenCreate {
  planta_id: number;
  centro_id: number;
  producto: string;
  cantidad: number;
  estado: string;
}

// src/models/KPI.ts
export interface KPI {
  total_ordenes: number;
  ordenes_pendientes: number;
  ordenes_completadas: number;
  productos_despachados: number;
}
```

### Frontend (TypeScript interfaces)

```typescript
// src/types/Planta.ts
export interface Planta {
  id: number;
  nombre: string;
  ubicacion: string;
}

// src/types/CentroDistribucion.ts
export interface CentroDistribucion {
  id: number;
  nombre: string;
  ubicacion: string;
}

// src/types/Orden.ts
export interface Orden {
  id: number;
  planta_id: number;
  centro_id: number;
  producto: string;
  cantidad: number;
  fecha_creacion: string; // ISO 8601 date string
  estado: string;
}

// src/types/OrdenCreate.ts
export interface OrdenCreate {
  planta_id: number;
  centro_id: number;
  producto: string;
  cantidad: number;
  estado: string;
}

// src/types/KPI.ts
export interface KPI {
  total_ordenes: number;
  ordenes_pendientes: number;
  ordenes_completadas: number;
  productos_despachados: number;
}
```

---

## 3. API ENDPOINTS

### GET /api/kpis

- **Method:** GET
- **Path:** /api/kpis
- **Request Body:** None
- **Response:**
  ```json
  {
    "total_ordenes": 123,
    "ordenes_pendientes": 45,
    "ordenes_completadas": 78,
    "productos_despachados": 1000
  }
  ```
  - **Schema:** `KPI`

---

### GET /api/ordenes

- **Method:** GET
- **Path:** /api/ordenes
- **Request Body:** None
- **Response:**
  ```json
  [
    {
      "id": 1,
      "planta_id": 2,
      "centro_id": 3,
      "producto": "Producto A",
      "cantidad": 100,
      "fecha_creacion": "2024-06-01T12:00:00Z",
      "estado": "pendiente"
    }
    // ...more Orden objects
  ]
  ```
  - **Schema:** `Orden[]`

---

### POST /api/ordenes

- **Method:** POST
- **Path:** /api/ordenes
- **Request Body:**
  ```json
  {
    "planta_id": 2,
    "centro_id": 3,
    "producto": "Producto A",
    "cantidad": 100,
    "estado": "pendiente"
  }
  ```
  - **Schema:** `OrdenCreate`
- **Response:**
  ```json
  {
    "id": 10,
    "planta_id": 2,
    "centro_id": 3,
    "producto": "Producto A",
    "cantidad": 100,
    "fecha_creacion": "2024-06-01T12:00:00Z",
    "estado": "pendiente"
  }
  ```
  - **Schema:** `Orden`

---

### GET /api/plantas

- **Method:** GET
- **Path:** /api/plantas
- **Request Body:** None
- **Response:**
  ```json
  [
    {
      "id": 1,
      "nombre": "Planta Norte",
      "ubicacion": "Ciudad A"
    }
    // ...more Planta objects
  ]
  ```
  - **Schema:** `Planta[]`

---

### GET /api/centros

- **Method:** GET
- **Path:** /api/centros
- **Request Body:** None
- **Response:**
  ```json
  [
    {
      "id": 1,
      "nombre": "CD Sur",
      "ubicacion": "Ciudad B"
    }
    // ...more CentroDistribucion objects
  ]
  ```
  - **Schema:** `CentroDistribucion[]`

---

## 4. FILE STRUCTURE

```
/
├── docker-compose.yml                # Multi-service orchestration (backend, frontend, db, redis)
├── .env.example                     # Template for environment variables
├── .gitignore                       # Git ignore rules
├── README.md                        # Project documentation
├── run.sh                           # Root-level startup script
├── backend/
│   ├── Dockerfile                   # Backend service Docker image
│   ├── package.json                 # Backend dependencies and scripts
│   ├── tsconfig.json                # TypeScript config for backend
│   ├── src/
│   │   ├── index.ts                 # Express app entry point
│   │   ├── server.ts                # HTTP server bootstrap
│   │   ├── routes/
│   │   │   ├── kpiRoutes.ts         # /api/kpis endpoint
│   │   │   ├── ordenRoutes.ts       # /api/ordenes endpoints
│   │   │   ├── plantaRoutes.ts      # /api/plantas endpoint
│   │   │   └── centroRoutes.ts      # /api/centros endpoint
│   │   ├── controllers/
│   │   │   ├── kpiController.ts     # KPI business logic
│   │   │   ├── ordenController.ts   # Orden business logic
│   │   │   ├── plantaController.ts  # Planta business logic
│   │   │   └── centroController.ts  # CentroDistribucion business logic
│   │   ├── models/
│   │   │   ├── Planta.ts            # Planta interface
│   │   │   ├── CentroDistribucion.ts# CentroDistribucion interface
│   │   │   ├── Orden.ts             # Orden interface
│   │   │   ├── OrdenCreate.ts       # OrdenCreate interface
│   │   │   └── KPI.ts               # KPI interface
│   │   ├── db/
│   │   │   ├── index.ts             # DB connection pool (PostgreSQL)
│   │   │   └── redis.ts             # Redis connection
│   │   ├── middlewares/
│   │   │   ├── errorHandler.ts      # Error handling middleware
│   │   │   └── cors.ts              # CORS config
│   │   └── utils/
│   │       └── validate.ts          # Request validation helpers
│   └── tests/
│       ├── orden.test.ts            # Orden endpoint tests
│       ├── kpi.test.ts              # KPI endpoint tests
│       └── planta.test.ts           # Planta endpoint tests
├── frontend/
│   ├── Dockerfile                   # Frontend service Docker image
│   ├── package.json                 # Frontend dependencies and scripts
│   ├── tsconfig.json                # TypeScript config for frontend
│   ├── public/
│   │   └── index.html               # HTML entry point
│   └── src/
│       ├── main.tsx                 # React app entry point
│       ├── App.tsx                  # Root component
│       ├── api/
│       │   ├── kpiApi.ts            # API client for KPIs
│       │   ├── ordenApi.ts          # API client for Ordenes
│       │   ├── plantaApi.ts         # API client for Plantas
│       │   └── centroApi.ts         # API client for Centros
│       ├── hooks/
│       │   ├── useKpis.ts           # KPI state hook
│       │   ├── useOrdenes.ts        # Ordenes state hook
│       │   ├── usePlantas.ts        # Plantas state hook
│       │   └── useCentros.ts        # Centros state hook
│       ├── types/
│       │   ├── Planta.ts            # Planta interface
│       │   ├── CentroDistribucion.ts# CentroDistribucion interface
│       │   ├── Orden.ts             # Orden interface
│       │   ├── OrdenCreate.ts       # OrdenCreate interface
│       │   └── KPI.ts               # KPI interface
│       ├── components/
│       │   ├── Dashboard.tsx        # Main dashboard view
│       │   ├── OrdenTable.tsx       # Ordenes table
│       │   ├── OrdenForm.tsx        # New orden form
│       │   ├── KpiCards.tsx         # KPI summary cards
│       │   ├── PlantaSelect.tsx     # Planta dropdown
│       │   └── CentroSelect.tsx     # Centro dropdown
│       └── styles/
│           └── main.css             # Global styles
```

---

## 5. ENVIRONMENT VARIABLES

| Name                | Type   | Description                                      | Example Value                |
|---------------------|--------|--------------------------------------------------|------------------------------|
| NODE_ENV            | string | Node.js environment                              | `development`                |
| PORT                | int    | Backend listening port                           | `8080`                       |
| FRONTEND_PORT       | int    | Frontend dev server port                         | `3000`                       |
| POSTGRES_HOST       | string | PostgreSQL host (RDS endpoint)                   | `distroviz-db.xxxx.rds.amazonaws.com` |
| POSTGRES_PORT       | int    | PostgreSQL port                                  | `5432`                       |
| POSTGRES_DB         | string | PostgreSQL database name                         | `distroviz`                  |
| POSTGRES_USER       | string | PostgreSQL username                              | `distroviz_user`             |
| POSTGRES_PASSWORD   | string | PostgreSQL password                              | `supersecret`                |
| REDIS_HOST          | string | Redis host                                       | `redis`                      |
| REDIS_PORT          | int    | Redis port                                       | `6379`                       |
| API_BASE_URL        | string | API Gateway base URL (frontend)                  | `https://api.distroviz.com`  |
| REACT_APP_API_URL   | string | API URL for React app                            | `http://localhost:8080/api`  |
| AWS_REGION          | string | AWS region for ECS, RDS, etc.                    | `us-east-1`                  |
| SQS_QUEUE_URL       | string | AWS SQS queue URL (future use)                   | `https://sqs.us-east-1.amazonaws.com/123456789012/distroviz` |

---

## 6. IMPORT CONTRACTS

### Backend

```typescript
// src/models/Planta.ts
export interface Planta

// src/models/CentroDistribucion.ts
export interface CentroDistribucion

// src/models/Orden.ts
export interface Orden

// src/models/OrdenCreate.ts
export interface OrdenCreate

// src/models/KPI.ts
export interface KPI

// src/db/index.ts
export const pool

// src/db/redis.ts
export const redisClient

// src/controllers/kpiController.ts
export const getKpis

// src/controllers/ordenController.ts
export const getOrdenes
export const createOrden

// src/controllers/plantaController.ts
export const getPlantas

// src/controllers/centroController.ts
export const getCentros

// src/routes/kpiRoutes.ts
export default kpiRouter

// src/routes/ordenRoutes.ts
export default ordenRouter

// src/routes/plantaRoutes.ts
export default plantaRouter

// src/routes/centroRoutes.ts
export default centroRouter

// src/middlewares/errorHandler.ts
export function errorHandler

// src/middlewares/cors.ts
export function corsMiddleware
```

### Frontend

```typescript
// src/types/Planta.ts
export interface Planta

// src/types/CentroDistribucion.ts
export interface CentroDistribucion

// src/types/Orden.ts
export interface Orden

// src/types/OrdenCreate.ts
export interface OrdenCreate

// src/types/KPI.ts
export interface KPI

// src/api/kpiApi.ts
export async function fetchKpis(): Promise<KPI>

// src/api/ordenApi.ts
export async function fetchOrdenes(): Promise<Orden[]>
export async function createOrden(data: OrdenCreate): Promise<Orden>

// src/api/plantaApi.ts
export async function fetchPlantas(): Promise<Planta[]>

// src/api/centroApi.ts
export async function fetchCentros(): Promise<CentroDistribucion[]>

// src/hooks/useKpis.ts
export function useKpis(): {
  kpis: KPI | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

// src/hooks/useOrdenes.ts
export function useOrdenes(): {
  ordenes: Orden[];
  loading: boolean;
  error: string | null;
  createOrden: (data: OrdenCreate) => Promise<void>;
  refreshing: boolean;
  refresh: () => void;
}

// src/hooks/usePlantas.ts
export function usePlantas(): {
  plantas: Planta[];
  loading: boolean;
  error: string | null;
}

// src/hooks/useCentros.ts
export function useCentros(): {
  centros: CentroDistribucion[];
  loading: boolean;
  error: string | null;
}
```

---

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### Shared State Primitives

```typescript
// src/hooks/useKpis.ts
useKpis() → {
  kpis: KPI | null,
  loading: boolean,
  error: string | null,
  refresh: () => void
}

// src/hooks/useOrdenes.ts
useOrdenes() → {
  ordenes: Orden[],
  loading: boolean,
  error: string | null,
  createOrden: (data: OrdenCreate) => Promise<void>,
  refreshing: boolean,
  refresh: () => void
}

// src/hooks/usePlantas.ts
usePlantas() → {
  plantas: Planta[],
  loading: boolean,
  error: string | null
}

// src/hooks/useCentros.ts
useCentros() → {
  centros: CentroDistribucion[],
  loading: boolean,
  error: string | null
}
```

### Reusable Components

```typescript
// Dashboard.tsx
Dashboard props: {}

// OrdenTable.tsx
OrdenTable props: {
  ordenes: Orden[],
  loading: boolean
}

// OrdenForm.tsx
OrdenForm props: {
  onSubmit: (data: OrdenCreate) => void,
  loading: boolean,
  plantas: Planta[],
  centros: CentroDistribucion[]
}

// KpiCards.tsx
KpiCards props: {
  kpis: KPI | null,
  loading: boolean
}

// PlantaSelect.tsx
PlantaSelect props: {
  plantas: Planta[],
  value: number | null,
  onChange: (id: number) => void
}

// CentroSelect.tsx
CentroSelect props: {
  centros: CentroDistribucion[],
  value: number | null,
  onChange: (id: number) => void
}
```

---

## 8. FILE EXTENSION CONVENTION

- **Frontend files:** `.tsx` (TypeScript React)
- **Backend files:** `.ts` (TypeScript)
- **Project language:** TypeScript (no JavaScript files)
- **Frontend entry point:** `/src/main.tsx` (as referenced in `public/index.html` via `<script src="/src/main.tsx">`)
- **Backend entry point:** `/backend/src/index.ts`
- **All React components and hooks use `.tsx` extension.**
- **All backend source files use `.ts` extension.**
- **No `.js` or `.jsx` files are present anywhere in the project.**

---