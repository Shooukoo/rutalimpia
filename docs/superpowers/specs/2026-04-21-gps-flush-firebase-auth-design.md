# Design: GpsFlushService + Firebase Auth Credentials

**Date:** 2026-04-21
**Scope:** `apps/main-server` (GpsFlushService) · `apps/client-gateway` (Firebase env vars)

---

## 1. GpsFlushService — Atomic Conservative Flush

### Context

Each GPS ping from a vehicle is written to two Redis keys:
- `vehicle:{id}:position` — latest position (TTL 1h)
- `vehicle:{id}:buffer` — append-only list of all pings (TTL 1h)

The flush cron must drain the buffer into PostGIS (`gps_logs` table via `flush_gps_logs` RPC) without losing pings. In this domain (waste collection), GPS history is used for audits and citizen complaints, so data loss is not acceptable.

### Failure policy: Atomic Conservative (Option B)

If the Supabase flush fails, the buffer is left untouched and retried on the next cron tick (every minute). Pings arriving during a flush are never deleted — only the exact snapshot taken at flush-start is trimmed on success.

### Port changes — `IGpsRealtimeRepository`

Two new methods added to the interface:

```ts
snapshotBuffer(vehicleId: string): Promise<{ count: number; pings: RawPing[] }>
trimBuffer(vehicleId: string, count: number): Promise<void>
```

Where `RawPing = { lat: number; lng: number; accuracy?: number; timestamp: string }`.

### Redis implementation — `RedisGpsRepository`

| Method | Redis commands |
|--------|---------------|
| `snapshotBuffer` | `LLEN` → N, then `LRANGE 0 N-1`, JSON.parse each element |
| `trimBuffer(id, N)` | `LTRIM N -1` (removes first N elements, preserves any newer pings) |

### Flush algorithm — `GpsFlushService.flushGpsBuffer()`

```
1. Fetch all keys: redis.keys('vehicle:*:buffer')
2. Promise.allSettled over all vehicleIds in parallel:
   a. snapshotBuffer(vehicleId) → { count, pings }
   b. If count === 0 → skip (nothing to flush)
   c. Map pings → GpsLog[] (vehicleId, GeoJsonPoint, accuracy, timestamp)
   d. logRepo.flush(logs)
      - On success → trimBuffer(vehicleId, count)
      - On error   → logger.error, do NOT trimBuffer (retry next tick)
3. Log summary: X vehicles flushed, Y failed
```

`Promise.allSettled` ensures a failure on one vehicle never blocks the others.

### Cron schedule

`@Cron(CronExpression.EVERY_MINUTE)` — unchanged from scaffold.

---

## 2. Firebase Auth — Credentials Configuration

### Context

`FirebaseAuthGuard` is already fully implemented as a global `APP_GUARD` in `client-gateway`. It initializes Firebase Admin SDK on module init and verifies Bearer tokens on every non-`@Public()` route.

### What needs to change

**`.env.example`** — add the three required vars (no real values):

```
FIREBASE_PROJECT_ID=<your-project-id>
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@<project>.iam.gserviceaccount.com
```

**`.env`** (gitignored) — user pastes real values. `PRIVATE_KEY` must be wrapped in double quotes because it contains literal `\n` sequences. The guard already calls `.replace(/\\n/g, '\n')` to parse it correctly.

No code changes required — the guard, DI wiring, and `@Public()` decorator are all in place.

### Runtime flow

```
HTTP Request → FirebaseAuthGuard
  ├─ Handler/class has @Public() → pass through
  ├─ Header: Authorization: Bearer <token>
  │     └─ admin.auth().verifyIdToken(token)
  │           ├─ Valid   → request.user = DecodedIdToken → pass
  │           └─ Invalid → 401 UnauthorizedException
  └─ No Authorization header → 401 UnauthorizedException ("Missing Bearer token")
```

---

## 3. Files Affected

| File | Change |
|------|--------|
| `libs/domain/src/gps/interfaces/gps-log.interface.ts` | Add `RawPing` type export |
| `apps/main-server/src/gps/domain/repositories/gps-realtime.repository.ts` | Add `snapshotBuffer` + `trimBuffer` to interface |
| `apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.ts` | Implement both new methods |
| `apps/main-server/src/gps/application/gps-flush.service.ts` | Implement `flushGpsBuffer()` body |
| `.env.example` | Add `FIREBASE_PROJECT_ID`, `FIREBASE_PRIVATE_KEY`, `FIREBASE_CLIENT_EMAIL` |

---

## 4. Out of Scope

- E2E / integration tests (separate task)
- WebSocket authentication for `GpsGateway` (separate task)
- Redis key scanning optimization (SCAN vs KEYS) — acceptable at current scale
