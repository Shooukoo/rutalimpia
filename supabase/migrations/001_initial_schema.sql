-- Enable PostGIS (must precede geometry columns)
CREATE EXTENSION IF NOT EXISTS postgis;

-- ─────────────────────────────────────────
-- TABLES
-- ─────────────────────────────────────────

-- ── Users ──────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  firebase_uid TEXT NOT NULL UNIQUE,
  name         TEXT NOT NULL,
  role         TEXT NOT NULL CHECK (role IN ('admin', 'driver')),
  phone        TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Vehicles ───────────────────────────
-- type: 'simple' = 3-4 ton capacity, 'compactor' = 12-15 ton capacity
CREATE TABLE IF NOT EXISTS vehicles (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  economic_number  TEXT NOT NULL UNIQUE,
  plates           TEXT NOT NULL UNIQUE,
  type             TEXT NOT NULL CHECK (type IN ('simple', 'compactor')),
  status           TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'maintenance', 'inactive')),
  brand            TEXT,
  model            TEXT,
  year             INTEGER,
  capacity_tons    NUMERIC(5,2) NOT NULL,
  notes            TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Routes ─────────────────────────────
-- route_type: residential = colonias normales, market = mercado municipal,
--             commercial = empresa(s) con convenio, rural = comunidades lejanas
-- has_steep_terrain: basura se deja en esquinas por pendiente pronunciada
-- has_narrow_alleys: callejones donde trabajadores rejuntan la basura
CREATE TABLE IF NOT EXISTS routes (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             TEXT NOT NULL,
  description      TEXT,
  route_type       TEXT NOT NULL DEFAULT 'residential'
                     CHECK (route_type IN ('residential', 'market', 'commercial', 'rural')),
  geometry         extensions.geometry(LineString, 4326) NOT NULL,
  distance_km      DOUBLE PRECISION GENERATED ALWAYS AS (extensions.ST_Length(geometry::extensions.geography) / 1000) STORED,
  has_steep_terrain BOOLEAN NOT NULL DEFAULT FALSE,
  has_narrow_alleys BOOLEAN NOT NULL DEFAULT FALSE,
  collection_notes TEXT,
  is_active        BOOLEAN NOT NULL DEFAULT TRUE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Shifts ─────────────────────────────
-- Replaces the old 'schedules' table. Defines fixed work shifts.
-- morning: 08:00–18:00 (6 trucks), night: 20:00–01:00 (2 trucks)
CREATE TABLE IF NOT EXISTS shifts (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT NOT NULL UNIQUE,
  start_time   TIME NOT NULL,
  end_time     TIME NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Collections (daily route assignments) ──
-- Trucks rotate between routes and shifts daily.
-- If a truck breaks down, its route goes uncovered (no replacement).
-- If a route is incomplete, it gets high priority the next day.
CREATE TABLE IF NOT EXISTS collections (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id        UUID NOT NULL REFERENCES vehicles(id),
  route_id          UUID NOT NULL REFERENCES routes(id),
  driver_id         UUID NOT NULL REFERENCES users(id),
  shift_id          UUID NOT NULL REFERENCES shifts(id),
  status            TEXT NOT NULL DEFAULT 'pending'
                      CHECK (status IN ('pending', 'in_progress', 'completed', 'incomplete', 'cancelled')),
  priority          TEXT NOT NULL DEFAULT 'normal'
                      CHECK (priority IN ('normal', 'high')),
  scheduled_date    DATE NOT NULL,
  started_at        TIMESTAMPTZ,
  ended_at          TIMESTAMPTZ,
  incomplete_reason TEXT,
  notes             TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Device Telemetry (periodic snapshots) ──
-- Stores battery level, GPS quality, and GSM/GPRS signal from ESP32 trackers.
-- gps_quality: no_fix = no satellites, poor = <3 sats, fair = 3-5, good = 6-8, excellent = 9+
-- gsm_signal_dbm: RSSI in dBm (e.g. -50 = excellent, -110 = poor)
CREATE TABLE IF NOT EXISTS device_telemetry (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id       UUID NOT NULL REFERENCES vehicles(id),
  battery_pct      INTEGER NOT NULL CHECK (battery_pct BETWEEN 0 AND 100),
  gps_quality      TEXT NOT NULL CHECK (gps_quality IN ('no_fix', 'poor', 'fair', 'good', 'excellent')),
  gsm_signal_dbm   INTEGER NOT NULL,
  gsm_connected    BOOLEAN NOT NULL DEFAULT TRUE,
  timestamp        TIMESTAMPTZ NOT NULL,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── GPS Logs ───────────────────────────
-- Each GPS ping now carries inline telemetry so we can correlate
-- position quality with signal strength at that exact moment.
CREATE TABLE IF NOT EXISTS gps_logs (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id       UUID NOT NULL REFERENCES vehicles(id),
  collection_id    UUID REFERENCES collections(id),
  location         extensions.geometry(Point, 4326) NOT NULL,
  accuracy         DOUBLE PRECISION,
  battery_pct      INTEGER NOT NULL CHECK (battery_pct BETWEEN 0 AND 100),
  gps_quality      TEXT NOT NULL CHECK (gps_quality IN ('no_fix', 'poor', 'fair', 'good', 'excellent')),
  gsm_signal_dbm   INTEGER NOT NULL,
  timestamp        TIMESTAMPTZ NOT NULL,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Campaigns ──────────────────────────
-- Tracks special collection events: neighborhood cleanups (Saturdays),
-- large/bulky waste collection, electronic waste drives, etc.
-- (No CRUD module yet — table only for future use)
CREATE TABLE IF NOT EXISTS campaigns (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,
  campaign_type   TEXT NOT NULL
                    CHECK (campaign_type IN ('neighborhood_cleanup', 'large_waste', 'electronic_waste', 'other')),
  description     TEXT,
  start_date      DATE NOT NULL,
  end_date        DATE,
  status          TEXT NOT NULL DEFAULT 'planned'
                    CHECK (status IN ('planned', 'active', 'completed', 'cancelled')),
  notes           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Waste Statistics ───────────────────
-- Daily record of total waste collected across all routes.
-- ~78,000 inhabitants → 90-100 tons/day normal, ~200 tons during festivals.
-- (No CRUD module yet — table only for future use)
CREATE TABLE IF NOT EXISTS waste_stats (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date            DATE NOT NULL UNIQUE,
  tons_collected  NUMERIC(7,2) NOT NULL,
  is_high_season  BOOLEAN NOT NULL DEFAULT FALSE,
  notes           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- INDEXES
-- ─────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_routes_geometry          ON routes          USING GIST (geometry);
CREATE INDEX IF NOT EXISTS idx_gps_logs_location        ON gps_logs        USING GIST (location);
CREATE INDEX IF NOT EXISTS idx_gps_logs_vehicle         ON gps_logs        (vehicle_id, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_collections_status       ON collections     (status);
CREATE INDEX IF NOT EXISTS idx_collections_date_shift   ON collections     (scheduled_date, shift_id);
CREATE INDEX IF NOT EXISTS idx_collections_priority     ON collections     (priority) WHERE priority = 'high';
CREATE INDEX IF NOT EXISTS idx_device_telemetry_vehicle ON device_telemetry (vehicle_id, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_campaigns_dates          ON campaigns       (start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_waste_stats_date         ON waste_stats     (date DESC);

-- ─────────────────────────────────────────
-- HELPER FUNCTIONS (required by PostgREST adapters)
-- ─────────────────────────────────────────

CREATE OR REPLACE FUNCTION insert_route(
  p_name            TEXT,
  p_description     TEXT,
  p_route_type      TEXT,
  p_geometry_json   TEXT,
  p_has_steep_terrain BOOLEAN DEFAULT FALSE,
  p_has_narrow_alleys BOOLEAN DEFAULT FALSE,
  p_collection_notes  TEXT DEFAULT NULL
)
RETURNS routes
LANGUAGE plpgsql
AS $$
DECLARE
  result routes;
BEGIN
  INSERT INTO routes (name, description, route_type, geometry, has_steep_terrain, has_narrow_alleys, collection_notes)
  VALUES (
    p_name,
    p_description,
    p_route_type,
    extensions.ST_GeomFromGeoJSON(p_geometry_json),
    p_has_steep_terrain,
    p_has_narrow_alleys,
    p_collection_notes
  )
  RETURNING * INTO result;
  RETURN result;
END;
$$;

CREATE OR REPLACE FUNCTION flush_gps_logs(p_logs JSONB)
RETURNS VOID
LANGUAGE plpgsql
AS $$
DECLARE
  log_entry JSONB;
BEGIN
  FOR log_entry IN SELECT * FROM jsonb_array_elements(p_logs)
  LOOP
    INSERT INTO gps_logs (vehicle_id, collection_id, location, accuracy, battery_pct, gps_quality, gsm_signal_dbm, timestamp)
    VALUES (
      (log_entry->>'vehicleId')::UUID,
      CASE WHEN log_entry->>'collectionId' IS NOT NULL
           THEN (log_entry->>'collectionId')::UUID
           ELSE NULL END,
      extensions.ST_GeomFromGeoJSON(log_entry->>'location'),
      (log_entry->>'accuracy')::DOUBLE PRECISION,
      (log_entry->>'batteryPct')::INTEGER,
      log_entry->>'gpsQuality',
      (log_entry->>'gsmSignalDbm')::INTEGER,
      (log_entry->>'timestamp')::TIMESTAMPTZ
    );
  END LOOP;
END;
$$;

-- ─────────────────────────────────────────
-- SEED DATA: Default shifts
-- ─────────────────────────────────────────

INSERT INTO shifts (name, start_time, end_time) VALUES
  ('morning', '08:00', '18:00'),
  ('night',   '20:00', '01:00')
ON CONFLICT (name) DO NOTHING;
