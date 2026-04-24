# RutaLimpia — Sensor GPS Integration via MQTT

**Date:** 2026-04-24
**Status:** Approved
**Scope:** ESP32 TTGO + SIM800 hardware sensor → MQTT → mqtt-bridge → NATS → main-server

---

## 1. Overview

RutaLimpia adds a hardware GPS sensor path alongside the existing mobile app path. Each garbage truck carries an ESP32 TTGO with an integrated SIM800 (2G/GPRS) that publishes location pings every 5-15 seconds via MQTT. A new `mqtt-bridge` NestJS app translates those MQTT messages into the existing NATS `gps.ping` pattern, so `main-server` handles both sources identically.

---

## 2. Architecture

```
ESP32 TTGO (SIM800 / GPRS)
  │  MQTT publish QoS 1
  │  topic: gps/vehicle/{vehicleId}/ping
  ▼
EMQX Broker  (port 8883 TLS prod / 1883 dev)
  │
  ▼
apps/mqtt-bridge  (new NestJS app — monorepo)
  │  NATS emit: 'gps.ping'
  ▼
apps/main-server  (unchanged)
  ├─ Redis SET  vehicle:{id}:position
  └─ Redis LPUSH vehicle:{id}:buffer  → cron flush → PostGIS
```

**Unchanged paths:**
- `client-gateway` WebSocket path for mobile app GPS pings is untouched.
- Both paths converge on the same `GPS_PATTERNS.PING` NATS pattern.
- Redis → PostGIS flush cron is untouched.
- WebSocket `gps:update` relay to admins is untouched.

---

## 3. ESP32 Firmware

### 3.1 Payload

```json
{
  "vehicleId": "uuid-del-vehiculo",
  "lat": 25.6866,
  "lng": -100.3161,
  "accuracy": 4.2,
  "timestamp": "2026-04-24T15:30:00Z",
  "collectionId": "uuid-string-or-null"
}
```

**Topic:** `gps/vehicle/{vehicleId}/ping`

### 3.2 MQTT Configuration

| Parameter | Value |
|---|---|
| Library | `PubSubClient` (Arduino) |
| QoS | 1 (at-least-once, broker ACKs each message) |
| cleanSession | `false` (broker remembers pending messages across reconnects) |
| Ping interval | 5-15 seconds |

### 3.3 Vehicle Identity

`vehicleId` is flashed as a constant in the firmware at installation time. No dynamic login from the device.

### 3.4 Offline Buffering

- Pings accumulate in a circular array in RAM (cap: 50 messages ≈ 5 KB) while disconnected.
- When the cap is exceeded, the oldest pings are dropped (newest are more valuable).
- On reconnect, the buffer drains in order with 200 ms between messages to avoid saturating GPRS.

### 3.5 Reconnection

Exponential backoff loop: 5s → 10s → 30s max. QoS 1 + `cleanSession=false` ensures the broker holds any undelivered messages while the device is offline.

---

## 4. MQTT Broker (EMQX)

### 4.1 Why EMQX

EMQX Community is free, ships with a web dashboard, and has built-in per-client auth and ACL — no plugins required.

### 4.2 Configuration

| Parameter | Value |
|---|---|
| Port | 8883 (TLS) production, 1883 dev-only |
| Auth | Username/password per device (`vehicleId` as username, secret flashed in firmware) |
| ACL | Each device may only publish to `gps/vehicle/{its-vehicleId}/ping` |
| Retained messages | OFF |
| Max QoS | 1 |

### 4.3 Docker

```yaml
emqx:
  image: emqx:5
  ports:
    - "1883:1883"
    - "8883:8883"
    - "18083:18083"  # web dashboard
  volumes:
    - ./emqx/data:/opt/emqx/data
```

---

## 5. `apps/mqtt-bridge`

### 5.1 Monorepo Structure

```
apps/mqtt-bridge/
├── src/
│   ├── gps/
│   │   ├── gps.module.ts
│   │   └── gps.handler.ts    ← subscribes MQTT, emits NATS
│   ├── app.module.ts
│   └── main.ts
└── tsconfig.app.json
```

### 5.2 Core Logic (`gps.handler.ts`)

On receiving a message on `gps/vehicle/+/ping`:
1. Parse and validate payload against `GpsPingDto` (reuses `libs/domain`).
2. If invalid: log `WARN` with topic + raw payload, discard — do not propagate.
3. If valid: `natsClient.emit(GPS_PATTERNS.PING, dto)`.

No business logic lives here. No direct Redis or Supabase access.

### 5.3 Environment Variables

```
MQTT_BROKER_URL=mqtt://emqx:1883
MQTT_USERNAME=bridge-service
MQTT_PASSWORD=<secret>
NATS_SERVERS=nats://nats:4222
```

---

## 6. Error Handling

| Scenario | Behavior |
|---|---|
| ESP32 loses signal | Circular buffer in RAM (50 msgs), drain on reconnect |
| EMQX down | ESP32 retries with backoff; QoS 1 queue preserved on EMQX restart |
| `mqtt-bridge` down | EMQX holds QoS 1 queue; bridge drains on reconnect via NestJS lifecycle hook |
| Malformed payload | Bridge discards + `WARN` log, never forwarded to NATS |
| Unknown `vehicleId` | `main-server` ignores silently (existing behavior) |
| QoS 1 duplicate retry | `vehicleId` + `timestamp` act as natural idempotency key in Redis |

---

## 7. Security

- TLS (port 8883) encrypts all GPS data over the cellular network in production.
- Per-device ACL prevents a compromised ESP32 from publishing to other vehicles' topics.
- `mqtt-bridge` authenticates to EMQX with its own service credentials (separate from device credentials).
- `vehicleId` secret is flashed at installation — not transmitted over the air after that.

---

## 8. What Does NOT Change

- `client-gateway` WebSocket GPS path (mobile app) — untouched.
- `main-server` GPS domain (`record-gps-ping`, `flush-gps-logs`) — untouched.
- `libs/contracts` `GPS_PATTERNS` — reused as-is.
- `libs/domain` `GpsPingDto` — reused as-is.
- Redis live position and PostGIS history flow — untouched.
