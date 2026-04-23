# Distrovis Dashboard

Sistema de gestión de distribución con backend Node.js/Express y frontend React.

## Arquitectura

- **Backend:** Node.js 20 + Express.js + PostgreSQL + Redis
- **Frontend:** React 18 + TypeScript + Vite
- **Infraestructura:** Docker Compose

## Requisitos

- Docker v24+
- Docker Compose v2.24+
- Node.js 20+ (para desarrollo local)

## Inicio Rápido

```bash
./run.sh
```

Accede a http://localhost:3000

## Endpoints API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/kpis | Obtener resumen de KPIs |
| GET | /api/ordenes | Listar todas las órdenes |
| POST | /api/ordenes | Crear nueva orden |
| GET | /api/plantas | Listar plantas |
| GET | /api/centros | Listar centros de distribución |
| GET | /health | Healthcheck |

## Desarrollo Local

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Variables de Entorno

Ver `.env.example` para configuración.