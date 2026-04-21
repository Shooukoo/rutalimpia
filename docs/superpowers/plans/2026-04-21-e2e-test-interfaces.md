# E2E Test Interfaces Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a dev-only auth bypass guard to `client-gateway` and a Postman collection that covers the full end-to-end flow (users → vehicles → routes → schedules → collections → GPS).

**Architecture:** A `DevAuthGuard` replaces `FirebaseAuthGuard` when `NODE_ENV=development`, reading `x-dev-user-id` and `x-dev-user-role` headers. The Postman collection auto-chains IDs between requests using `pm.environment.set()` in test scripts. WebSocket GPS requests are configured manually in Postman using the step-by-step guide in Task 4.

**Tech Stack:** NestJS guards, Jest (unit tests), Postman Collection v2.1 JSON, Socket.IO (WebSocket).

---

## File Map

| Action | File | Purpose |
|---|---|---|
| Create | `apps/client-gateway/src/common/guards/dev-auth.guard.ts` | Guard that reads `x-dev-user-id` / `x-dev-user-role` headers in dev mode |
| Create | `apps/client-gateway/src/common/guards/dev-auth.guard.spec.ts` | Unit tests for `DevAuthGuard` |
| Modify | `apps/client-gateway/src/client-gateway.module.ts` | Swap `FirebaseAuthGuard` → `DevAuthGuard` when `NODE_ENV=development` |
| Create | `tools/postman/RutaLimpia-Dev.postman_environment.json` | Postman environment with base variables |
| Create | `tools/postman/RutaLimpia-E2E.postman_collection.json` | Full E2E collection with auto-chaining scripts |

---

## Task 1: DevAuthGuard — Tests

**Files:**
- Create: `apps/client-gateway/src/common/guards/dev-auth.guard.spec.ts`

- [ ] **Step 1: Create the test file**

```ts
// apps/client-gateway/src/common/guards/dev-auth.guard.spec.ts
import { DevAuthGuard } from './dev-auth.guard';
import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

const makeCtx = (
  headers: Record<string, string>,
  isPublic = false,
): ExecutionContext => {
  const request: Record<string, unknown> = { headers };
  return {
    switchToHttp: () => ({ getRequest: () => request }),
    getHandler: () => ({}),
    getClass: () => ({}),
    __request: request,
  } as unknown as ExecutionContext;
};

describe('DevAuthGuard', () => {
  let guard: DevAuthGuard;
  let reflector: jest.Mocked<Reflector>;

  beforeEach(() => {
    reflector = { getAllAndOverride: jest.fn().mockReturnValue(false) } as any;
    guard = new DevAuthGuard(reflector);
  });

  it('sets request.user and returns true when both headers are present', () => {
    const request: Record<string, unknown> = {
      headers: { 'x-dev-user-id': 'user-123', 'x-dev-user-role': 'admin' },
    };
    const ctx = {
      switchToHttp: () => ({ getRequest: () => request }),
      getHandler: () => ({}),
      getClass: () => ({}),
    } as unknown as ExecutionContext;

    const result = guard.canActivate(ctx);

    expect(result).toBe(true);
    expect(request['user']).toEqual({ uid: 'user-123', role: 'admin' });
  });

  it('throws UnauthorizedException when x-dev-user-id is missing', () => {
    const ctx = makeCtx({ 'x-dev-user-role': 'admin' });
    expect(() => guard.canActivate(ctx)).toThrow(UnauthorizedException);
  });

  it('throws UnauthorizedException when x-dev-user-role is missing', () => {
    const ctx = makeCtx({ 'x-dev-user-id': 'user-123' });
    expect(() => guard.canActivate(ctx)).toThrow(UnauthorizedException);
  });

  it('throws UnauthorizedException when both headers are missing', () => {
    const ctx = makeCtx({});
    expect(() => guard.canActivate(ctx)).toThrow(UnauthorizedException);
  });

  it('returns true without checking headers when route is @Public()', () => {
    reflector.getAllAndOverride.mockReturnValue(true);
    const ctx = makeCtx({});
    expect(guard.canActivate(ctx)).toBe(true);
  });
});
```

- [ ] **Step 2: Run the tests — expect FAIL (DevAuthGuard not yet implemented)**

```bash
npx jest --testPathPattern="dev-auth.guard.spec.ts" --no-coverage
```

Expected output: `Cannot find module './dev-auth.guard'`

---

## Task 2: DevAuthGuard — Implementation

**Files:**
- Create: `apps/client-gateway/src/common/guards/dev-auth.guard.ts`

- [ ] **Step 1: Create the guard**

```ts
// apps/client-gateway/src/common/guards/dev-auth.guard.ts
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class DevAuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<{
      headers: Record<string, string>;
      user?: { uid: string; role: string };
    }>();

    const uid = request.headers['x-dev-user-id'];
    const role = request.headers['x-dev-user-role'];

    if (!uid || !role) {
      throw new UnauthorizedException(
        'Dev mode requires x-dev-user-id and x-dev-user-role headers',
      );
    }

    request.user = { uid, role };
    return true;
  }
}
```

- [ ] **Step 2: Run the tests — expect PASS**

```bash
npx jest --testPathPattern="dev-auth.guard.spec.ts" --no-coverage
```

Expected output:
```
PASS apps/client-gateway/src/common/guards/dev-auth.guard.spec.ts
  DevAuthGuard
    ✓ sets request.user and returns true when both headers are present
    ✓ throws UnauthorizedException when x-dev-user-id is missing
    ✓ throws UnauthorizedException when x-dev-user-role is missing
    ✓ throws UnauthorizedException when both headers are missing
    ✓ returns true without checking headers when route is @Public()

Test Suites: 1 passed, 1 passed
```

- [ ] **Step 3: Commit**

```bash
git add apps/client-gateway/src/common/guards/dev-auth.guard.ts \
        apps/client-gateway/src/common/guards/dev-auth.guard.spec.ts
git commit -m "feat(gateway): add DevAuthGuard for development auth bypass"
```

---

## Task 3: Wire DevAuthGuard into Module

**Files:**
- Modify: `apps/client-gateway/src/client-gateway.module.ts`

- [ ] **Step 1: Replace the FirebaseAuthGuard provider with a conditional**

The current provider is:
```ts
{ provide: APP_GUARD, useClass: FirebaseAuthGuard },
```

Replace the entire `client-gateway.module.ts` with:

```ts
// apps/client-gateway/src/client-gateway.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { FirebaseAuthGuard } from './common/guards/firebase-auth.guard';
import { DevAuthGuard } from './common/guards/dev-auth.guard';
import { UsersController } from './users/users.controller';
import { VehiclesController } from './vehicles/vehicles.controller';
import { RoutesController } from './routes/routes.controller';
import { SchedulesController } from './schedules/schedules.controller';
import { CollectionsController } from './collections/collections.controller';
import { GpsController } from './gps/gps.controller';
import { GpsGateway } from './gps/gps.gateway';

const isDev = process.env.NODE_ENV === 'development';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 100 }]),
    ClientsModule.registerAsync([
      {
        name: 'NATS_SERVICE',
        useFactory: (config: ConfigService) => ({
          transport: Transport.NATS,
          options: { servers: [config.get<string>('NATS_URL', 'nats://localhost:4222')] },
        }),
        inject: [ConfigService],
      },
    ]),
  ],
  controllers: [
    UsersController,
    VehiclesController,
    RoutesController,
    SchedulesController,
    CollectionsController,
    GpsController,
  ],
  providers: [
    GpsGateway,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: isDev ? DevAuthGuard : FirebaseAuthGuard },
  ],
})
export class ClientGatewayModule {}
```

- [ ] **Step 2: Verify the app starts in dev mode without Firebase errors**

Make sure `.env` has `NODE_ENV=development`. Run:

```bash
npm run start:dev -- --entryFile apps/client-gateway/src/main
```

Expected: server starts on port 3001 (or whatever `GATEWAY_PORT` is set to) with no Firebase initialization errors in the log.

If you see `Error: FIREBASE_PROJECT_ID is not defined`, check that `NODE_ENV=development` in your `.env` file — the `isDev` flag should be `true` and `FirebaseAuthGuard` should not be instantiated.

- [ ] **Step 3: Commit**

```bash
git add apps/client-gateway/src/client-gateway.module.ts
git commit -m "feat(gateway): swap to DevAuthGuard when NODE_ENV=development"
```

---

## Task 4: Postman Environment File

**Files:**
- Create: `tools/postman/RutaLimpia-Dev.postman_environment.json`

- [ ] **Step 1: Create the tools/postman directory and environment file**

```bash
mkdir -p tools/postman
```

Then create `tools/postman/RutaLimpia-Dev.postman_environment.json`:

```json
{
  "id": "ruta-limpia-dev-env",
  "name": "RutaLimpia-Dev",
  "values": [
    { "key": "baseUrl",      "value": "http://localhost:3001/api/v1", "enabled": true },
    { "key": "wsUrl",        "value": "http://localhost:3001",        "enabled": true },
    { "key": "devAdminId",   "value": "user-admin-test",              "enabled": true },
    { "key": "devDriverId",  "value": "user-driver-test",             "enabled": true },
    { "key": "userId_admin", "value": "",                             "enabled": true },
    { "key": "userId_driver","value": "",                             "enabled": true },
    { "key": "vehicleId",    "value": "",                             "enabled": true },
    { "key": "routeId",      "value": "",                             "enabled": true },
    { "key": "scheduleId",   "value": "",                             "enabled": true },
    { "key": "collectionId", "value": "",                             "enabled": true }
  ],
  "_postman_variable_scope": "environment"
}
```

- [ ] **Step 2: Commit**

```bash
git add tools/postman/RutaLimpia-Dev.postman_environment.json
git commit -m "feat(tools): add Postman dev environment file"
```

---

## Task 5: Postman Collection File

**Files:**
- Create: `tools/postman/RutaLimpia-E2E.postman_collection.json`

- [ ] **Step 1: Create the collection file**

Create `tools/postman/RutaLimpia-E2E.postman_collection.json` with the following content. Every request uses `{{baseUrl}}` and the common dev-auth headers:

```json
{
  "info": {
    "name": "RutaLimpia E2E",
    "_postman_id": "ruta-limpia-e2e-collection",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "1. Users",
      "item": [
        {
          "name": "POST /users (admin)",
          "event": [
            {
              "listen": "test",
              "script": {
                "exec": [
                  "const res = pm.response.json();",
                  "pm.environment.set('userId_admin', res.id);"
                ],
                "type": "text/javascript"
              }
            }
          ],
          "request": {
            "method": "POST",
            "header": [
              { "key": "Content-Type",    "value": "application/json" },
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"firebaseUid\": \"{{devAdminId}}\",\n  \"name\": \"Admin Test\",\n  \"role\": \"admin\",\n  \"phone\": \"+521234567890\"\n}",
              "options": { "raw": { "language": "json" } }
            },
            "url": { "raw": "{{baseUrl}}/users", "host": ["{{baseUrl}}"], "path": ["users"] }
          }
        },
        {
          "name": "POST /users (driver)",
          "event": [
            {
              "listen": "test",
              "script": {
                "exec": [
                  "const res = pm.response.json();",
                  "pm.environment.set('userId_driver', res.id);"
                ],
                "type": "text/javascript"
              }
            }
          ],
          "request": {
            "method": "POST",
            "header": [
              { "key": "Content-Type",    "value": "application/json" },
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"firebaseUid\": \"{{devDriverId}}\",\n  \"name\": \"Driver Test\",\n  \"role\": \"driver\",\n  \"phone\": \"+529876543210\"\n}",
              "options": { "raw": { "language": "json" } }
            },
            "url": { "raw": "{{baseUrl}}/users", "host": ["{{baseUrl}}"], "path": ["users"] }
          }
        },
        {
          "name": "GET /users/me",
          "request": {
            "method": "GET",
            "header": [
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "url": { "raw": "{{baseUrl}}/users/me", "host": ["{{baseUrl}}"], "path": ["users", "me"] }
          }
        },
        {
          "name": "GET /users",
          "request": {
            "method": "GET",
            "header": [
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "url": { "raw": "{{baseUrl}}/users", "host": ["{{baseUrl}}"], "path": ["users"] }
          }
        }
      ]
    },
    {
      "name": "2. Vehicles",
      "item": [
        {
          "name": "POST /vehicles",
          "event": [
            {
              "listen": "test",
              "script": {
                "exec": [
                  "const res = pm.response.json();",
                  "pm.environment.set('vehicleId', res.id);"
                ],
                "type": "text/javascript"
              }
            }
          ],
          "request": {
            "method": "POST",
            "header": [
              { "key": "Content-Type",    "value": "application/json" },
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"economicNumber\": \"T-001\",\n  \"plates\": \"ABC-123\",\n  \"brand\": \"Mercedes\",\n  \"model\": \"Econic\",\n  \"year\": 2022\n}",
              "options": { "raw": { "language": "json" } }
            },
            "url": { "raw": "{{baseUrl}}/vehicles", "host": ["{{baseUrl}}"], "path": ["vehicles"] }
          }
        },
        {
          "name": "GET /vehicles",
          "request": {
            "method": "GET",
            "header": [
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "url": { "raw": "{{baseUrl}}/vehicles", "host": ["{{baseUrl}}"], "path": ["vehicles"] }
          }
        },
        {
          "name": "PATCH /vehicles/:id/status",
          "request": {
            "method": "PATCH",
            "header": [
              { "key": "Content-Type",    "value": "application/json" },
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"status\": \"active\"\n}",
              "options": { "raw": { "language": "json" } }
            },
            "url": {
              "raw": "{{baseUrl}}/vehicles/{{vehicleId}}/status",
              "host": ["{{baseUrl}}"],
              "path": ["vehicles", "{{vehicleId}}", "status"]
            }
          }
        }
      ]
    },
    {
      "name": "3. Routes",
      "item": [
        {
          "name": "POST /routes",
          "event": [
            {
              "listen": "test",
              "script": {
                "exec": [
                  "const res = pm.response.json();",
                  "pm.environment.set('routeId', res.id);"
                ],
                "type": "text/javascript"
              }
            }
          ],
          "request": {
            "method": "POST",
            "header": [
              { "key": "Content-Type",    "value": "application/json" },
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Ruta Norte Test\",\n  \"description\": \"Ruta de prueba zona norte\",\n  \"geometry\": {\n    \"type\": \"LineString\",\n    \"coordinates\": [\n      [-99.1332, 19.4326],\n      [-99.1350, 19.4340],\n      [-99.1370, 19.4355],\n      [-99.1390, 19.4370],\n      [-99.1410, 19.4385]\n    ]\n  }\n}",
              "options": { "raw": { "language": "json" } }
            },
            "url": { "raw": "{{baseUrl}}/routes", "host": ["{{baseUrl}}"], "path": ["routes"] }
          }
        },
        {
          "name": "GET /routes",
          "request": {
            "method": "GET",
            "header": [
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "url": { "raw": "{{baseUrl}}/routes", "host": ["{{baseUrl}}"], "path": ["routes"] }
          }
        }
      ]
    },
    {
      "name": "4. Schedules",
      "item": [
        {
          "name": "POST /schedules",
          "event": [
            {
              "listen": "test",
              "script": {
                "exec": [
                  "const res = pm.response.json();",
                  "pm.environment.set('scheduleId', res.id);"
                ],
                "type": "text/javascript"
              }
            }
          ],
          "request": {
            "method": "POST",
            "header": [
              { "key": "Content-Type",    "value": "application/json" },
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"routeId\": \"{{routeId}}\",\n  \"daysOfWeek\": [1, 2, 3, 4, 5],\n  \"startTime\": \"07:00\",\n  \"endTime\": \"14:00\"\n}",
              "options": { "raw": { "language": "json" } }
            },
            "url": { "raw": "{{baseUrl}}/schedules", "host": ["{{baseUrl}}"], "path": ["schedules"] }
          }
        },
        {
          "name": "GET /schedules/today",
          "request": {
            "method": "GET",
            "header": [
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "url": { "raw": "{{baseUrl}}/schedules/today", "host": ["{{baseUrl}}"], "path": ["schedules", "today"] }
          }
        }
      ]
    },
    {
      "name": "5. Collections",
      "item": [
        {
          "name": "POST /collections",
          "event": [
            {
              "listen": "test",
              "script": {
                "exec": [
                  "const res = pm.response.json();",
                  "pm.environment.set('collectionId', res.id);"
                ],
                "type": "text/javascript"
              }
            }
          ],
          "request": {
            "method": "POST",
            "header": [
              { "key": "Content-Type",    "value": "application/json" },
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"vehicleId\": \"{{vehicleId}}\",\n  \"routeId\": \"{{routeId}}\",\n  \"driverId\": \"{{userId_driver}}\",\n  \"scheduledDate\": \"2026-04-21\"\n}",
              "options": { "raw": { "language": "json" } }
            },
            "url": { "raw": "{{baseUrl}}/collections", "host": ["{{baseUrl}}"], "path": ["collections"] }
          }
        },
        {
          "name": "GET /collections/active",
          "request": {
            "method": "GET",
            "header": [
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "url": { "raw": "{{baseUrl}}/collections/active", "host": ["{{baseUrl}}"], "path": ["collections", "active"] }
          }
        },
        {
          "name": "PATCH /collections/:id/start  [driver]",
          "request": {
            "method": "PATCH",
            "header": [
              { "key": "x-dev-user-id",   "value": "{{devDriverId}}" },
              { "key": "x-dev-user-role", "value": "driver" }
            ],
            "url": {
              "raw": "{{baseUrl}}/collections/{{collectionId}}/start",
              "host": ["{{baseUrl}}"],
              "path": ["collections", "{{collectionId}}", "start"]
            }
          }
        },
        {
          "name": "PATCH /collections/:id/end  [driver]",
          "request": {
            "method": "PATCH",
            "header": [
              { "key": "x-dev-user-id",   "value": "{{devDriverId}}" },
              { "key": "x-dev-user-role", "value": "driver" }
            ],
            "url": {
              "raw": "{{baseUrl}}/collections/{{collectionId}}/end",
              "host": ["{{baseUrl}}"],
              "path": ["collections", "{{collectionId}}", "end"]
            }
          }
        }
      ]
    },
    {
      "name": "6. GPS — REST",
      "item": [
        {
          "name": "GET /gps/live",
          "request": {
            "method": "GET",
            "header": [
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "url": { "raw": "{{baseUrl}}/gps/live", "host": ["{{baseUrl}}"], "path": ["gps", "live"] }
          }
        },
        {
          "name": "GET /gps/vehicles/:id/history",
          "request": {
            "method": "GET",
            "header": [
              { "key": "x-dev-user-id",   "value": "{{devAdminId}}" },
              { "key": "x-dev-user-role", "value": "admin" }
            ],
            "url": {
              "raw": "{{baseUrl}}/gps/vehicles/{{vehicleId}}/history?from=2026-04-21T00:00:00Z&to=2026-04-21T23:59:59Z",
              "host": ["{{baseUrl}}"],
              "path": ["gps", "vehicles", "{{vehicleId}}", "history"],
              "query": [
                { "key": "from", "value": "2026-04-21T00:00:00Z" },
                { "key": "to",   "value": "2026-04-21T23:59:59Z" }
              ]
            }
          }
        }
      ]
    }
  ]
}
```

- [ ] **Step 2: Commit**

```bash
git add tools/postman/RutaLimpia-E2E.postman_collection.json
git commit -m "feat(tools): add Postman E2E collection with auto-chaining scripts"
```

---

## Task 6: Import into Postman + WebSocket Setup

The WebSocket Socket.IO requests cannot be reliably represented in a static JSON file across Postman versions. Set them up manually using these exact steps.

**Import the collection and environment:**

- [ ] **Step 1: Import files into Postman**
  1. Open Postman
  2. Click **Import** (top-left)
  3. Drag both files into the import dialog:
     - `tools/postman/RutaLimpia-E2E.postman_collection.json`
     - `tools/postman/RutaLimpia-Dev.postman_environment.json`
  4. In the top-right environment dropdown, select **RutaLimpia-Dev**

**Add WebSocket GPS Driver request:**

- [ ] **Step 2: Create the driver GPS ping request**
  1. In the sidebar, find the **RutaLimpia E2E** collection → right-click → **Add folder** → name it `7. GPS — WebSocket`
  2. Right-click the folder → **Add request** → name it `GPS Ping (Driver)`
  3. In the request, click the method dropdown (where it says `GET`) → select **Socket.IO**
  4. Set URL to: `{{wsUrl}}/gps`
  5. In the **Events** tab (bottom panel), click **+ New event listener** → type `gps:update` → this lets you see updates relayed to admins
  6. In the **Message** tab:
     - Event name: `gps:ping`
     - Message body (select **JSON**):
       ```json
       {
         "vehicleId": "{{vehicleId}}",
         "collectionId": "{{collectionId}}",
         "lat": 19.4326,
         "lng": -99.1332,
         "accuracy": 5,
         "timestamp": "2026-04-21T10:00:00Z"
       }
       ```
  7. Click **Connect**, then **Send** 5 times, changing `lat`/`lng` slightly each time to simulate movement:
     - Ping 1: `lat: 19.4326, lng: -99.1332`
     - Ping 2: `lat: 19.4340, lng: -99.1350`
     - Ping 3: `lat: 19.4355, lng: -99.1370`
     - Ping 4: `lat: 19.4370, lng: -99.1390`
     - Ping 5: `lat: 19.4385, lng: -99.1410`

**Add WebSocket GPS Admin listener:**

- [ ] **Step 3: Create the admin GPS listener request**
  1. Right-click `7. GPS — WebSocket` → **Add request** → name it `GPS Listen (Admin)`
  2. Select **Socket.IO** method
  3. URL: `{{wsUrl}}/gps`
  4. In the **Handshake** tab, add a query param: `role` = `admin` (this triggers the gateway to join `room:admins`)
  5. In **Events** tab → **+ New event listener** → type `gps:update`
  6. Click **Connect** — you will receive `gps:update` events whenever the driver sends pings

**Verify the full flow:**

- [ ] **Step 4: Run the full E2E flow**
  1. Make sure `docker-compose up` is running (Redis + NATS)
  2. Make sure `npm run start:dev` is running for both apps
  3. In Postman, run folders 1–6 in order using the **Run Collection** button (or manually request by request)
  4. Verify: after folder 5, `GET /collections/active` returns your collection with `status: in_progress`
  5. After folder 6, `GET /gps/live` returns the vehicle's last position
  6. Open GPS Listen (Admin) → Connect. Open GPS Ping (Driver) → Connect → Send pings. Watch `gps:update` arrive in the Admin listener.

---

## Self-Review Checklist

- **Spec coverage:**
  - [x] DevAuthGuard (Task 1–2) reads `x-dev-user-id` / `x-dev-user-role`
  - [x] Guard only active in `development` (Task 3 module change)
  - [x] Postman environment with all base + auto-populated variables (Task 4)
  - [x] Full collection: users → vehicles → routes → schedules → collections → GPS REST (Task 5)
  - [x] WebSocket GPS setup with exact Postman steps (Task 6)
  - [x] Driver requests use `{{devDriverId}}` + `driver` role override
- **No placeholders:** All code is complete. All test assertions are specific.
- **Type consistency:** `request.user = { uid, role }` in `DevAuthGuard` matches `req.user.uid` used in `UsersController.me()`.
