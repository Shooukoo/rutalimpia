# RutaLimpia — E2E Test Interfaces Design

**Date:** 2026-04-21
**Status:** Approved
**Scope:** Postman collection + dev auth bypass para probar el flujo completo

---

## 1. Objetivo

Crear interfaces desechables para verificar el flujo end-to-end de la app durante desarrollo, sin depender de Firebase Auth ni de un frontend real. La solución tiene dos partes: un bypass de auth en `client-gateway` y una colección Postman con auto-chaining de IDs.

---

## 2. Dev Auth Bypass

### Principio

Un guard de NestJS que solo se activa cuando `NODE_ENV=development`. En vez de validar un Firebase token, lee dos headers personalizados enviados desde Postman:

| Header | Ejemplo |
|---|---|
| `x-dev-user-id` | `user-admin-123` |
| `x-dev-user-role` | `admin` \| `driver` |

El guard construye el mismo objeto de usuario que produciría el guard de Firebase real, por lo que el resto del código no nota diferencia.

### Archivos

- **Nuevo:** `apps/client-gateway/src/common/guards/dev-auth.guard.ts`
- **Modificado:** `apps/client-gateway/src/client-gateway.module.ts` — registrar el guard condicionalmente solo en `development`

### Contrato del guard

```ts
// dev-auth.guard.ts
// Solo activo cuando NODE_ENV === 'development'
// Lee x-dev-user-id y x-dev-user-role del request
// Inyecta { userId, role } en request.user
// Si los headers faltan, lanza UnauthorizedException
```

En producción (`NODE_ENV=production`) el guard no se registra — Firebase Auth sigue siendo obligatorio.

---

## 3. Colección Postman

### Archivos

```
tools/postman/
├── RutaLimpia-E2E.postman_collection.json
└── RutaLimpia-Dev.postman_environment.json
```

### Variables de entorno base

| Variable | Valor inicial |
|---|---|
| `baseUrl` | `http://localhost:3001/api/v1` |
| `wsUrl` | `http://localhost:3001` |
| `devAdminId` | `user-admin-test` |
| `devDriverId` | `user-driver-test` |
| `devRole` | `admin` |

Las siguientes variables se auto-populan mediante scripts durante la ejecución:

`userId_admin`, `userId_driver`, `vehicleId`, `routeId`, `scheduleId`, `collectionId`

### Estructura de carpetas

```
RutaLimpia E2E
├── 1. Users
│   ├── POST /users  (crea admin)      → guarda {{userId_admin}}
│   ├── POST /users  (crea driver)     → guarda {{userId_driver}}
│   └── GET  /users/me
├── 2. Vehicles
│   ├── POST /vehicles                 → guarda {{vehicleId}}
│   └── PATCH /vehicles/:id/status
├── 3. Routes
│   └── POST /routes                   → guarda {{routeId}}
├── 4. Schedules
│   └── POST /schedules                → guarda {{scheduleId}}
├── 5. Collections
│   ├── POST /collections              → guarda {{collectionId}}
│   ├── PATCH /collections/:id/start
│   └── PATCH /collections/:id/end
├── 6. GPS — REST
│   ├── GET /gps/live
│   └── GET /gps/vehicles/:id/history
└── 7. GPS — WebSocket
    ├── Connect /gps  (driver emite gps:ping x5)
    └── Connect /gps  (admin escucha gps:update)
```

### Patrón de auto-chaining

Cada request de creación incluye un script en la pestaña **Tests** de Postman:

```js
// Ejemplo para POST /vehicles
const res = pm.response.json();
pm.environment.set('vehicleId', res.id);
```

Los requests siguientes usan `{{vehicleId}}` en la URL o el body sin intervención manual.

### Headers comunes (definidos a nivel colección)

```
Content-Type:    application/json
x-dev-user-id:   {{devAdminId}}
x-dev-user-role: {{devRole}}
```

Para requests de driver se sobreescriben a nivel request individual con `{{devDriverId}}` y `driver`.

### WebSocket (Carpeta 7)

Postman soporta Socket.IO nativo. Cada request WebSocket:
- **URL:** `{{wsUrl}}/gps`
- **Tipo:** Socket.IO
- **Evento emitido:** `gps:ping` con payload `{ vehicleId, collectionId, lat, lng, timestamp }`
- **Listener configurado:** `gps:update` (para la request de admin)

Se crean 5 pings con coordenadas distintas para simular movimiento del vehículo.

---

## 4. Flujo de ejecución esperado

```
1. Levantar servicios: docker-compose up (Redis, NATS) + npm run start:dev
2. Abrir Postman → importar colección + environment
3. Seleccionar environment "RutaLimpia-Dev"
4. Ejecutar carpetas en orden (1 → 7)
5. Verificar:
   - Carpeta 5: collection pasa de pending → in_progress → completed
   - Carpeta 6: gps/live muestra posición del vehículo
   - Carpeta 7: admin recibe gps:update por cada ping del driver
```

---

## 5. Lo que NO incluye

- Autenticación Firebase real (se agrega cuando haya app vinculada)
- Tests automatizados de CI (esto es solo para exploración manual)
- Casos de error (400, 403, 404) — solo happy path
