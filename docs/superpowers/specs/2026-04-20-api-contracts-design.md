# RutaLimpia — API Contracts Design

**Date:** 2026-04-20  
**Status:** Approved  
**Scope:** client-gateway REST endpoints, WebSocket events, NATS patterns

---

## Convenciones Globales

```
Base URL:     /api/v1
Auth:         Authorization: Bearer <firebase-id-token>
Content-Type: application/json
Roles:        admin | driver
Errores:      { error: string, message: string, details?: object }
```

---

## 1. REST Endpoints

### `/users`

| Método | Path | Roles | Descripción |
|---|---|---|---|
| `GET` | `/users/me` | admin, driver | Perfil propio |
| `POST` | `/users` | admin | Crear perfil post-registro Firebase |
| `GET` | `/users` | admin | Listar usuarios |
| `GET` | `/users/:id` | admin | Obtener usuario |
| `PATCH` | `/users/:id` | admin | Actualizar usuario |

```ts
// POST /users — Request
{ firebaseUid: string, name: string, role: 'admin' | 'driver', phone?: string }

// User shape
{ id: string, firebaseUid: string, name: string, role: string, phone?: string, createdAt: string }

// GET /users — Response
{ data: User[], total: number, page: number, limit: number }
```

### `/vehicles`

| Método | Path | Roles | Descripción |
|---|---|---|---|
| `GET` | `/vehicles` | admin | Listar vehículos |
| `POST` | `/vehicles` | admin | Crear vehículo |
| `GET` | `/vehicles/:id` | admin, driver | Obtener vehículo |
| `PATCH` | `/vehicles/:id` | admin | Actualizar datos |
| `PATCH` | `/vehicles/:id/status` | admin | Cambiar estado |

```ts
// POST /vehicles — Request
{ economicNumber: string, plates: string, brand?: string, model?: string, year?: number }

// Vehicle shape
{ id: string, economicNumber: string, plates: string, status: 'active'|'maintenance'|'inactive', brand?: string }

// PATCH /vehicles/:id/status — Request
{ status: 'active' | 'maintenance' | 'inactive' }
```

### `/routes`

| Método | Path | Roles | Descripción |
|---|---|---|---|
| `GET` | `/routes` | admin | Listar rutas |
| `POST` | `/routes` | admin | Crear ruta con geometría |
| `GET` | `/routes/:id` | admin, driver | Obtener ruta + geometría |
| `PATCH` | `/routes/:id` | admin | Actualizar ruta |

```ts
// POST /routes — Request
{
  name: string,
  description?: string,
  geometry: { type: 'LineString', coordinates: [number, number][] }  // [lng, lat][]
}

// Route shape
{
  id: string, name: string,
  geometry: { type: 'LineString', coordinates: [number, number][] },
  distanceKm: number,
  createdAt: string
}
```

### `/schedules`

| Método | Path | Roles | Descripción |
|---|---|---|---|
| `GET` | `/schedules` | admin | Listar horarios |
| `POST` | `/schedules` | admin | Crear horario |
| `GET` | `/schedules/:id` | admin | Obtener horario |
| `PATCH` | `/schedules/:id` | admin | Actualizar horario |
| `GET` | `/schedules/today` | admin, driver | Horarios del día actual |

```ts
// POST /schedules — Request
{
  routeId: string,
  daysOfWeek: (0|1|2|3|4|5|6)[],  // 0=Domingo
  startTime: string,                // "07:30"
  endTime: string                   // "14:00"
}
```

### `/collections`

| Método | Path | Roles | Descripción |
|---|---|---|---|
| `GET` | `/collections` | admin | Listar (filtros: status, date, vehicleId) |
| `POST` | `/collections` | admin | Crear/asignar recolección |
| `GET` | `/collections/active` | admin | Recolecciones en curso |
| `GET` | `/collections/:id` | admin, driver | Obtener recolección |
| `PATCH` | `/collections/:id/start` | driver | Iniciar recolección |
| `PATCH` | `/collections/:id/end` | driver | Finalizar recolección |

```ts
// POST /collections — Request
{ vehicleId: string, routeId: string, driverId: string, scheduledDate: string }

// Collection shape
{
  id: string,
  vehicle: { id: string, economicNumber: string, plates: string },
  route: { id: string, name: string },
  driver: { id: string, name: string },
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled',
  startedAt?: string,
  endedAt?: string,
  scheduledDate: string
}
```

### `/gps`

| Método | Path | Roles | Descripción |
|---|---|---|---|
| `GET` | `/gps/live` | admin | Posición actual de todos los vehículos (Redis) |
| `GET` | `/gps/vehicles/:vehicleId/history` | admin | Histórico de trayectoria (PostGIS) |

```ts
// GET /gps/live
{ data: [{ vehicleId: string, lat: number, lng: number, timestamp: string }] }

// GET /gps/vehicles/:vehicleId/history?from=ISO&to=ISO
{ vehicleId: string, logs: [{ lat: number, lng: number, timestamp: string }], total: number }
```

---

## 2. WebSocket Events (Socket.IO)

### Namespace `/gps`

```ts
// Driver → servidor (cada 5-10 s)
socket.emit('gps:ping', { vehicleId: string, collectionId: string, lat: number, lng: number, accuracy?: number, timestamp: string })

// Servidor → admins
socket.to('room:admins').emit('gps:update', { vehicleId: string, lat: number, lng: number, timestamp: string })
```

### Namespace `/collections`

```ts
// Servidor → room de la colección
socket.to(`room:collection:${id}`).emit('collection:status-changed', {
  collectionId: string, status: 'in_progress'|'completed'|'cancelled', timestamp: string
})

// Servidor → admins
socket.to('room:admins').emit('vehicle:status-changed', { vehicleId: string, status: string })
```

**Rooms:**
- `room:admins` — todos los admins conectados
- `room:collection:{id}` — seguimiento de una recolección específica

---

## 3. NATS Patterns (`libs/contracts`)

```ts
// users.patterns.ts
export const USERS_PATTERNS = {
  CREATE: 'users.create', FIND_ONE: 'users.find-one',
  FIND_ALL: 'users.find-all', UPDATE: 'users.update', FIND_ME: 'users.find-me',
} as const

// vehicles.patterns.ts
export const VEHICLES_PATTERNS = {
  CREATE: 'vehicles.create', FIND_ONE: 'vehicles.find-one',
  FIND_ALL: 'vehicles.find-all', UPDATE: 'vehicles.update', UPDATE_STATUS: 'vehicles.update-status',
} as const

// routes.patterns.ts
export const ROUTES_PATTERNS = {
  CREATE: 'routes.create', FIND_ONE: 'routes.find-one',
  FIND_ALL: 'routes.find-all', UPDATE: 'routes.update',
} as const

// schedules.patterns.ts
export const SCHEDULES_PATTERNS = {
  CREATE: 'schedules.create', FIND_ONE: 'schedules.find-one',
  FIND_ALL: 'schedules.find-all', UPDATE: 'schedules.update', FIND_TODAY: 'schedules.find-today',
} as const

// collections.patterns.ts
export const COLLECTIONS_PATTERNS = {
  CREATE: 'collections.create', FIND_ONE: 'collections.find-one',
  FIND_ALL: 'collections.find-all', FIND_ACTIVE: 'collections.find-active',
  START: 'collections.start', END: 'collections.end',
} as const

// gps.patterns.ts
export const GPS_PATTERNS = {
  PING: 'gps.ping',           // driver → Redis (tiempo real)
  FLUSH: 'gps.flush',         // cron → Redis→PostGIS
  GET_LIVE: 'gps.get-live',   // admin → Redis
  GET_HISTORY: 'gps.get-history', // admin → PostGIS
} as const
```

---

## 4. Flujo GPS End-to-End

```
Mobile App
  └─ WS emit('gps:ping', { vehicleId, lat, lng })
        ↓
  client-gateway  [valida Firebase token]
        ↓  NATS: 'gps.ping'
  main-server → record-gps-ping.use-case.ts
        ├─ Redis SET vehicle:{vehicleId}:position   (posición actual)
        └─ Redis LPUSH vehicle:{vehicleId}:buffer   (buffer para flush)

  [Cron cada N min] → 'gps.flush'
  main-server → flush-gps-logs.use-case.ts
        └─ PostGIS INSERT INTO gps_logs

  Admin Web
  └─ WS 'gps:update' ← client-gateway relay desde Redis pub/sub
```
