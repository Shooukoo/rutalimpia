# GpsFlushService + Firebase Auth Credentials Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the atomic-conservative GPS buffer flush (Redis → PostGIS) and wire Firebase Admin SDK credentials into the environment.

**Architecture:** `GpsFlushService` uses LLEN+LRANGE+LTRIM to atomically snapshot and drain `vehicle:*:buffer` Redis keys into `gps_logs` via Supabase RPC — trimming only the exact entries that were flushed, leaving any newer pings untouched. Three new methods are added to `IGpsRealtimeRepository` to keep Redis details out of the service. Firebase only requires adding env vars; the guard is already complete.

**Tech Stack:** NestJS, ioredis, `@nestjs/schedule`, Supabase JS client, Jest

---

## File Map

| File | Action | Responsibility |
|------|--------|---------------|
| `libs/domain/src/gps/interfaces/gps-log.interface.ts` | Modify | Add `RawPing` interface |
| `apps/main-server/src/gps/domain/repositories/gps-realtime.repository.ts` | Modify | Add `getBufferedVehicleIds`, `snapshotBuffer`, `trimBuffer` to `IGpsRealtimeRepository` |
| `apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.ts` | Modify | Implement new methods + fix `ping()` to persist `collectionId` |
| `apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.spec.ts` | Create | Unit tests for new Redis methods |
| `apps/main-server/src/gps/application/gps-flush.service.ts` | Modify | Implement `flushGpsBuffer()` body + add `Logger` |
| `apps/main-server/src/gps/application/gps-flush.service.spec.ts` | Create | Unit tests for flush logic (conservative behavior) |
| `.env.example` | Modify | Add Firebase Admin SDK env vars |

---

### Task 1: Add `RawPing` type + fix `ping()` to persist `collectionId`

`RawPing` is the shape stored in each Redis buffer slot. Currently `ping()` omits `collectionId` from the serialized payload — this means collection association would be lost on flush. This task fixes both issues together.

**Files:**
- Modify: `libs/domain/src/gps/interfaces/gps-log.interface.ts`
- Modify: `apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.ts`

- [ ] **Step 1: Add `RawPing` to domain interfaces**

Open `libs/domain/src/gps/interfaces/gps-log.interface.ts` and append:

```ts
export interface RawPing {
  lat: number;
  lng: number;
  accuracy?: number;
  timestamp: string;   // ISO 8601
  collectionId?: string;
}
```

Full file after edit:

```ts
export interface GeoJsonPoint {
  type: 'Point';
  coordinates: [number, number];  // [lng, lat]
}

export interface IGpsLog {
  id: string;
  vehicleId: string;
  collectionId?: string;
  location: GeoJsonPoint;
  accuracy?: number;
  timestamp: Date;
}

export interface RawPing {
  lat: number;
  lng: number;
  accuracy?: number;
  timestamp: string;
  collectionId?: string;
}
```

- [ ] **Step 2: Update `ping()` in `RedisGpsRepository` to include `collectionId`**

In `apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.ts`, replace the `ping()` method body:

```ts
async ping(dto: GpsPingDto): Promise<void> {
  const payload = JSON.stringify({
    lat: dto.lat,
    lng: dto.lng,
    accuracy: dto.accuracy,
    timestamp: dto.timestamp,
    collectionId: dto.collectionId,
  });
  const posKey    = `vehicle:${dto.vehicleId}:position`;
  const bufferKey = `vehicle:${dto.vehicleId}:buffer`;
  await this.redis.set(posKey, payload, 'EX', 3600);
  await this.redis.lpush(bufferKey, payload);
  await this.redis.expire(bufferKey, 3600);
}
```

- [ ] **Step 3: Commit**

```bash
git add libs/domain/src/gps/interfaces/gps-log.interface.ts \
        apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.ts
git commit -m "feat(gps): add RawPing type and persist collectionId in Redis buffer payload"
```

---

### Task 2: Extend `IGpsRealtimeRepository` with buffer-drain methods

**Files:**
- Modify: `apps/main-server/src/gps/domain/repositories/gps-realtime.repository.ts`

- [ ] **Step 1: Add three new method signatures to the interface**

Replace the entire file:

```ts
import { GeoJsonPoint, GpsPingDto, RawPing } from '@app/domain';

export const GPS_REALTIME_REPOSITORY = 'GPS_REALTIME_REPOSITORY';

export interface IGpsRealtimeRepository {
  ping(dto: GpsPingDto): Promise<void>;
  getLive(): Promise<Record<string, GeoJsonPoint>>;
  getBufferedVehicleIds(): Promise<string[]>;
  snapshotBuffer(vehicleId: string): Promise<{ count: number; pings: RawPing[] }>;
  trimBuffer(vehicleId: string, count: number): Promise<void>;
}
```

- [ ] **Step 2: Commit**

```bash
git add apps/main-server/src/gps/domain/repositories/gps-realtime.repository.ts
git commit -m "feat(gps): extend IGpsRealtimeRepository with buffer drain port methods"
```

---

### Task 3: Implement buffer methods in `RedisGpsRepository` (TDD)

**Files:**
- Create: `apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.spec.ts`
- Modify: `apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.ts`

- [ ] **Step 1: Write failing tests**

Create `apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.spec.ts`:

```ts
import { RedisGpsRepository } from './redis-gps.repository';

const mockRedis = {
  set: jest.fn(),
  lpush: jest.fn(),
  expire: jest.fn(),
  mget: jest.fn(),
  keys: jest.fn(),
  llen: jest.fn(),
  lrange: jest.fn(),
  ltrim: jest.fn(),
};

describe('RedisGpsRepository', () => {
  let repo: RedisGpsRepository;

  beforeEach(() => {
    jest.clearAllMocks();
    repo = new RedisGpsRepository(mockRedis as any);
  });

  describe('getBufferedVehicleIds', () => {
    it('returns empty array when no buffer keys exist', async () => {
      mockRedis.keys.mockResolvedValue([]);
      expect(await repo.getBufferedVehicleIds()).toEqual([]);
    });

    it('extracts vehicleId from buffer key names', async () => {
      mockRedis.keys.mockResolvedValue(['vehicle:abc:buffer', 'vehicle:xyz:buffer']);
      expect(await repo.getBufferedVehicleIds()).toEqual(['abc', 'xyz']);
    });
  });

  describe('snapshotBuffer', () => {
    it('returns count 0 and empty pings when buffer is empty', async () => {
      mockRedis.llen.mockResolvedValue(0);
      const result = await repo.snapshotBuffer('v1');
      expect(result).toEqual({ count: 0, pings: [] });
      expect(mockRedis.lrange).not.toHaveBeenCalled();
    });

    it('returns parsed pings and calls LRANGE with correct bounds', async () => {
      const ping = {
        lat: 10, lng: 20, accuracy: 5,
        timestamp: '2026-04-21T10:00:00.000Z',
        collectionId: 'c1',
      };
      mockRedis.llen.mockResolvedValue(1);
      mockRedis.lrange.mockResolvedValue([JSON.stringify(ping)]);

      const result = await repo.snapshotBuffer('v1');

      expect(result.count).toBe(1);
      expect(result.pings).toEqual([ping]);
      expect(mockRedis.lrange).toHaveBeenCalledWith('vehicle:v1:buffer', 0, 0);
    });
  });

  describe('trimBuffer', () => {
    it('calls LTRIM with count as the start index to preserve newer pings', async () => {
      await repo.trimBuffer('v1', 3);
      expect(mockRedis.ltrim).toHaveBeenCalledWith('vehicle:v1:buffer', 3, -1);
    });
  });
});
```

- [ ] **Step 2: Run tests and verify they fail**

```bash
npx jest redis-gps.repository.spec --no-coverage
```

Expected: FAIL — `getBufferedVehicleIds`, `snapshotBuffer`, `trimBuffer` not found on class.

- [ ] **Step 3: Implement the three new methods**

In `apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.ts`:

1. Update the import at the top:

```ts
import { GeoJsonPoint, GpsPingDto, RawPing } from '@app/domain';
```

2. Append these three methods to the `RedisGpsRepository` class (before the closing `}`):

```ts
async getBufferedVehicleIds(): Promise<string[]> {
  const keys = await this.redis.keys('vehicle:*:buffer');
  return keys.map(k => k.split(':')[1]);
}

async snapshotBuffer(vehicleId: string): Promise<{ count: number; pings: RawPing[] }> {
  const key = `vehicle:${vehicleId}:buffer`;
  const count = await this.redis.llen(key);
  if (count === 0) return { count: 0, pings: [] };
  const raw = await this.redis.lrange(key, 0, count - 1);
  const pings = raw.map(r => JSON.parse(r) as RawPing);
  return { count, pings };
}

async trimBuffer(vehicleId: string, count: number): Promise<void> {
  await this.redis.ltrim(`vehicle:${vehicleId}:buffer`, count, -1);
}
```

- [ ] **Step 4: Run tests and verify they pass**

```bash
npx jest redis-gps.repository.spec --no-coverage
```

Expected: PASS — 5 tests passing.

- [ ] **Step 5: Commit**

```bash
git add apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.ts \
        apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.spec.ts
git commit -m "feat(gps): implement snapshotBuffer, trimBuffer, getBufferedVehicleIds in RedisGpsRepository"
```

---

### Task 4: Implement `GpsFlushService.flushGpsBuffer()` (TDD)

**Files:**
- Create: `apps/main-server/src/gps/application/gps-flush.service.spec.ts`
- Modify: `apps/main-server/src/gps/application/gps-flush.service.ts`

- [ ] **Step 1: Write failing tests**

Create `apps/main-server/src/gps/application/gps-flush.service.spec.ts`:

```ts
import { Logger } from '@nestjs/common';
import { GpsFlushService } from './gps-flush.service';

const mockRealtimeRepo = {
  getBufferedVehicleIds: jest.fn(),
  snapshotBuffer: jest.fn(),
  trimBuffer: jest.fn(),
};

const mockLogRepo = {
  flush: jest.fn(),
};

describe('GpsFlushService', () => {
  let service: GpsFlushService;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(Logger.prototype, 'log').mockImplementation(() => {});
    jest.spyOn(Logger.prototype, 'error').mockImplementation(() => {});
    service = new GpsFlushService(mockRealtimeRepo as any, mockLogRepo as any);
  });

  it('does nothing when no vehicles have buffered pings', async () => {
    mockRealtimeRepo.getBufferedVehicleIds.mockResolvedValue([]);
    await service.flushGpsBuffer();
    expect(mockLogRepo.flush).not.toHaveBeenCalled();
  });

  it('skips vehicle whose buffer snapshot has count 0', async () => {
    mockRealtimeRepo.getBufferedVehicleIds.mockResolvedValue(['v1']);
    mockRealtimeRepo.snapshotBuffer.mockResolvedValue({ count: 0, pings: [] });
    await service.flushGpsBuffer();
    expect(mockLogRepo.flush).not.toHaveBeenCalled();
    expect(mockRealtimeRepo.trimBuffer).not.toHaveBeenCalled();
  });

  it('flushes logs to PostGIS and trims Redis buffer on success', async () => {
    const ping = {
      lat: 10, lng: 20, accuracy: 5,
      timestamp: '2026-04-21T10:00:00.000Z',
      collectionId: 'c1',
    };
    mockRealtimeRepo.getBufferedVehicleIds.mockResolvedValue(['v1']);
    mockRealtimeRepo.snapshotBuffer.mockResolvedValue({ count: 1, pings: [ping] });
    mockLogRepo.flush.mockResolvedValue(undefined);

    await service.flushGpsBuffer();

    expect(mockLogRepo.flush).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({
          vehicleId: 'v1',
          collectionId: 'c1',
          location: { type: 'Point', coordinates: [20, 10] },
          accuracy: 5,
        }),
      ]),
    );
    expect(mockRealtimeRepo.trimBuffer).toHaveBeenCalledWith('v1', 1);
  });

  it('does NOT trim Redis buffer when Supabase flush fails (conservative)', async () => {
    const ping = { lat: 10, lng: 20, timestamp: '2026-04-21T10:00:00.000Z' };
    mockRealtimeRepo.getBufferedVehicleIds.mockResolvedValue(['v1']);
    mockRealtimeRepo.snapshotBuffer.mockResolvedValue({ count: 1, pings: [ping] });
    mockLogRepo.flush.mockRejectedValue(new Error('Supabase down'));

    await service.flushGpsBuffer();

    expect(mockRealtimeRepo.trimBuffer).not.toHaveBeenCalled();
  });

  it('continues processing remaining vehicles when one fails (Promise.allSettled)', async () => {
    const ping = { lat: 10, lng: 20, timestamp: '2026-04-21T10:00:00.000Z' };
    mockRealtimeRepo.getBufferedVehicleIds.mockResolvedValue(['v1', 'v2']);
    mockRealtimeRepo.snapshotBuffer
      .mockResolvedValueOnce({ count: 1, pings: [ping] })
      .mockResolvedValueOnce({ count: 1, pings: [ping] });
    mockLogRepo.flush
      .mockRejectedValueOnce(new Error('Supabase down'))
      .mockResolvedValueOnce(undefined);

    await service.flushGpsBuffer();

    expect(mockRealtimeRepo.trimBuffer).toHaveBeenCalledTimes(1);
    expect(mockRealtimeRepo.trimBuffer).toHaveBeenCalledWith('v2', 1);
  });
});
```

- [ ] **Step 2: Run tests and verify they fail**

```bash
npx jest gps-flush.service.spec --no-coverage
```

Expected: FAIL — `flushGpsBuffer` body is empty (TODO comment).

- [ ] **Step 3: Implement `GpsFlushService`**

Replace the entire contents of `apps/main-server/src/gps/application/gps-flush.service.ts`:

```ts
import { Inject, Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { GpsLog } from '../domain/entities/gps-log.entity';
import type { IGpsRealtimeRepository } from '../domain/repositories/gps-realtime.repository';
import { GPS_REALTIME_REPOSITORY } from '../domain/repositories/gps-realtime.repository';
import type { IGpsLogRepository } from '../domain/repositories/gps-log.repository';
import { GPS_LOG_REPOSITORY } from '../domain/repositories/gps-log.repository';

@Injectable()
export class GpsFlushService {
  private readonly logger = new Logger(GpsFlushService.name);

  constructor(
    @Inject(GPS_REALTIME_REPOSITORY) private readonly realtimeRepo: IGpsRealtimeRepository,
    @Inject(GPS_LOG_REPOSITORY)      private readonly logRepo: IGpsLogRepository,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async flushGpsBuffer(): Promise<void> {
    const vehicleIds = await this.realtimeRepo.getBufferedVehicleIds();
    if (vehicleIds.length === 0) return;

    const results = await Promise.allSettled(
      vehicleIds.map(id => this.flushVehicle(id)),
    );

    const flushed = results.filter(r => r.status === 'fulfilled').length;
    const failed  = results.filter(r => r.status === 'rejected').length;
    this.logger.log(`GPS flush: ${flushed} flushed, ${failed} failed`);
  }

  private async flushVehicle(vehicleId: string): Promise<void> {
    const { count, pings } = await this.realtimeRepo.snapshotBuffer(vehicleId);
    if (count === 0) return;

    const logs = pings.map(p => new GpsLog({
      id: '',
      vehicleId,
      collectionId: p.collectionId,
      location: { type: 'Point', coordinates: [p.lng, p.lat] },
      accuracy: p.accuracy,
      timestamp: new Date(p.timestamp),
    }));

    try {
      await this.logRepo.flush(logs);
      await this.realtimeRepo.trimBuffer(vehicleId, count);
    } catch (err) {
      this.logger.error(`Flush failed for vehicle ${vehicleId}, retrying next tick`, err);
      throw err;
    }
  }
}
```

- [ ] **Step 4: Run tests and verify they pass**

```bash
npx jest gps-flush.service.spec --no-coverage
```

Expected: PASS — 5 tests passing.

- [ ] **Step 5: Run full test suite to check for regressions**

```bash
npx jest --no-coverage
```

Expected: all pre-existing tests still pass.

- [ ] **Step 6: Commit**

```bash
git add apps/main-server/src/gps/application/gps-flush.service.ts \
        apps/main-server/src/gps/application/gps-flush.service.spec.ts
git commit -m "feat(gps): implement atomic-conservative GpsFlushService with LLEN+LRANGE+LTRIM"
```

---

### Task 5: Firebase credentials — update `.env.example`

**Files:**
- Modify: `.env.example`

- [ ] **Step 1: Append Firebase vars to `.env.example`**

Add to the end of `.env.example`:

```
# Firebase Admin SDK
FIREBASE_PROJECT_ID=<your-project-id>
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@<project>.iam.gserviceaccount.com
```

- [ ] **Step 2: Add real values to your local `.env`**

Copy the three values from your Firebase service account into `.env` (file is gitignored). Wrap `FIREBASE_PRIVATE_KEY` in double quotes and keep literal `\n` — do not expand newlines. Example:

```
FIREBASE_PROJECT_ID=rutalimpia-prod
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvAIBADANBgkq...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-abc12@rutalimpia-prod.iam.gserviceaccount.com
```

- [ ] **Step 3: Verify the guard rejects unauthenticated requests**

Start the client-gateway:

```bash
npx nx serve client-gateway
```

Hit any protected endpoint without a token:

```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3001/users
```

Expected: `401`

- [ ] **Step 4: Commit**

```bash
git add .env.example
git commit -m "chore: add Firebase Admin SDK env vars to .env.example"
```
