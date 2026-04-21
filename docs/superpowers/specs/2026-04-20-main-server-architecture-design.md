# RutaLimpia — Main Server Architecture Design

**Date:** 2026-04-20  
**Status:** Approved  
**Scope:** Monorepo structure + main-server internal architecture

---

## 1. Overview

RutaLimpia is a GPS logistics and tracking system for garbage collection trucks. The system is built as a NestJS monorepo with multiple microservices communicating over NATS.

**Stack:**
- Framework: NestJS (monorepo with workspace apps)
- Database: Supabase (PostgreSQL + PostGIS)
- Cache / Real-time GPS: Redis
- Messaging: NATS
- Auth: Firebase Auth (enforced at client-gateway)

---

## 2. Architecture Decision: Monorepo with Shared Libraries (Option C)

Multiple apps share DTOs, domain interfaces, and messaging contracts via two dedicated `libs/`:

| Library | Purpose |
|---|---|
| `libs/contracts` | NATS message patterns and event payloads (transport protocol) |
| `libs/domain` | Shared DTOs and domain interfaces (business model) |

Keeping `contracts` and `domain` separate ensures that changing the message broker (e.g. NATS → Kafka) only affects `libs/contracts`, not business logic.

---

## 3. Monorepo Structure

```
RutaLimpia/
├── apps/
│   ├── client-gateway/     ← REST + WebSocket. Firebase Auth enforced here.
│   ├── main-server/        ← Core business logic. NATS listener.
│   └── ai-worker/          ← Future. Placeholder only.
├── libs/
│   ├── contracts/          ← NATS patterns: { GPS_PING: 'gps.ping', ... }
│   └── domain/             ← Shared DTOs and interfaces per domain
├── nest-cli.json
├── package.json
├── tsconfig.json
└── tsconfig.base.json
```

---

## 4. main-server Internal Architecture (Screaming Architecture)

Organized by domain, not by technical layer. Each domain folder screams its business purpose.

### 4.1 Domains

| Domain | Responsibility |
|---|---|
| `users/` | User profiles linked to Firebase Auth (roles: admin, driver) |
| `vehicles/` | Truck info (economic number, plates, status) |
| `routes/` | Collection routes using PostGIS LineString geometry |
| `schedules/` | Days and times assigned to routes |
| `collections/` | Transactional entity joining vehicle + route + driver with start/end times |
| `gps/` | Real-time GPS pings (Redis) and periodic flush to PostGIS Point logs |

### 4.2 Internal Domain Structure

Each domain follows the same internal layering:

```
{domain}/
├── domain/
│   ├── entities/           ← Pure business objects (no framework deps)
│   └── repositories/       ← Interfaces (ports) — dependency inversion
├── application/
│   └── use-cases/          ← One file per use case
├── infrastructure/
│   └── persistence/        ← Supabase adapters implementing repository ports
└── {domain}.module.ts
```

**Exception — GPS domain:** Has two infrastructure adapters under the same port:
- `infrastructure/cache/redis-gps.repository.ts` — real-time writes
- `infrastructure/persistence/supabase-gps-log.repository.ts` — historical flush

### 4.3 Centralized Infrastructure (`_infra/`)

Prefixed with `_` to visually separate from domain folders. Contains no business logic — only provider setup.

```
_infra/
├── database/supabase.module.ts
├── cache/redis.module.ts
└── messaging/nats.module.ts
```

---

## 5. Key Architectural Principles

1. **Dependency Inversion:** `domain/repositories/` are interfaces. Application layer depends on the interface, not on Supabase or Redis directly.
2. **Clean boundaries:** No domain imports from another domain directly. Cross-domain communication goes through NATS or shared `libs/domain` interfaces.
3. **GPS dual-store:** Redis is the source of truth for current vehicle position. Supabase/PostGIS is the historical store. The `flush-gps-logs` use-case drains Redis → PostGIS periodically.
4. **Auth boundary:** Firebase token validation happens exclusively in `client-gateway`. `main-server` trusts the userId forwarded in NATS message payloads.

---

## 6. Next Steps

- [ ] Paso 2: Define REST and WebSocket contracts (client-gateway → Mobile App + Admin Web)
- [ ] Paso 3: Implement repositories and PostGIS spatial schemas
