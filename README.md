# App Karting

Sistema de gestión de carreras de karting. Permite registrar pilotos, equipos, carreras y resultados con cálculo automático de puntos.

## Estructura

```
app-karting/
├── backend/       # API REST con Express + MongoDB
├── frontend/      # SPA con React + Vite + MUI
└── pre_model/     # Datos de referencia (JSON exportados de MongoDB)
```

## Backend

### Requisitos
- Node.js 18+
- MongoDB

### Instalación
```bash
cd backend
yarn install
cp .env.example .env.development
# Configurar MONGODB_URI y JWT_SECRET en .env.development
yarn dev
```

### Endpoints principales
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Login
- `GET/POST/PUT/DELETE /api/teams` - CRUD de equipos
- `GET/POST/PUT/DELETE /api/pilots` - CRUD de pilotos
- `GET/POST/PUT/DELETE /api/races` - CRUD de carreras
- `PUT /api/races/:id/participants` - Actualizar participantes
- `PUT /api/races/:id/finalize` - Finalizar carrera y calcular puntos
- `GET /api/race-results/race/:raceId` - Resultados de una carrera
- `GET/POST/PUT/DELETE /api/score-configs` - Config. de puntaje

## Frontend

### Instalación
```bash
cd frontend
yarn install
cp .env.example .env.development
# Configurar VITE_API_URL en .env.development
yarn dev
```

### Módulos
- **Pilotos**: CRUD con equipo asociado
- **Equipos**: CRUD con colores primario, secundario, terciario
- **Carreras**: Gestión completa con participantes drag & drop, tiempos por vuelta y finalización
- **Config. Puntaje**: Sistema dinámico o fijo, bonos de podio, vuelta rápida y mejor promedio

## Despliegue

### Frontend (Vercel)
1. Conectar repositorio en Vercel
2. Root directory: `frontend`
3. Build command: `yarn build`
4. Output directory: `dist`
5. Variables de entorno: `VITE_API_URL`

### Backend (Render)
1. Conectar repositorio en Render
2. Root directory: `backend`
3. Build command: `yarn install`
4. Start command: `yarn start`
5. Variables de entorno: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `NODE_ENV=production`, `PORT=3005`
