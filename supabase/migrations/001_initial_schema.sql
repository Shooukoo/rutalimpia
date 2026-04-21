-- Enable PostGIS (must precede geometry columns)
CREATE EXTENSION IF NOT EXISTS postgis;

-- ─────────────────────────────────────────
-- ENUMS / DOMAIN TYPES
-- ─────────────────────────────────────────

-- users.role
-- vehicles.status
-- collections.status
-- (Using TEXT + CHECK to keep migrations simple and avoid ENUM ALTER TABLE complexity)

-- ─────────────────────────────────────────
-- TABLES
-- ─────────────────────────────────────────

CREATE TABLE IF NOT EXISTS users (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  firebase_uid TEXT NOT NULL UNIQUE,
  name         TEXT NOT NULL,
  role         TEXT NOT NULL CHECK (role IN ('admin', 'driver')),
  phone        TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS vehicles (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  economic_number  TEXT NOT NULL UNIQUE,
  plates           TEXT NOT NULL UNIQUE,
  status           TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'maintenance', 'inactive')),
  brand            TEXT,
  model            TEXT,
  year             INTEGER,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS routes (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT NOT NULL,
  description  TEXT,
  geometry     geometry(LineString, 4326) NOT NULL,
  distance_km  DOUBLE PRECISION GENERATED ALWAYS AS (ST_Length(geometry::geography) / 1000) STORED,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS schedules (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  route_id     UUID NOT NULL REFERENCES routes(id) ON DELETE CASCADE,
  days_of_week INTEGER[] NOT NULL,
  start_time   TIME NOT NULL,
  end_time     TIME NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS collections (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id     UUID NOT NULL REFERENCES vehicles(id),
  route_id       UUID NOT NULL REFERENCES routes(id),
  driver_id      UUID NOT NULL REFERENCES users(id),
  status         TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  scheduled_date DATE NOT NULL,
  started_at     TIMESTAMPTZ,
  ended_at       TIMESTAMPTZ,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS gps_logs (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id    UUID NOT NULL REFERENCES vehicles(id),
  collection_id UUID REFERENCES collections(id),
  location      geometry(Point, 4326) NOT NULL,
  accuracy      DOUBLE PRECISION,
  timestamp     TIMESTAMPTZ NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- SPATIAL INDEXES
-- ─────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_routes_geometry    ON routes    USING GIST (geometry);
CREATE INDEX IF NOT EXISTS idx_gps_logs_location  ON gps_logs  USING GIST (location);
CREATE INDEX IF NOT EXISTS idx_gps_logs_vehicle   ON gps_logs  (vehicle_id, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_collections_status ON collections (status);

-- ─────────────────────────────────────────
-- HELPER FUNCTIONS (required by PostgREST adapters)
-- PostgREST cannot pass geometry values directly in .insert().
-- These functions accept GeoJSON strings and handle the ST_GeomFromGeoJSON conversion.
-- ─────────────────────────────────────────

CREATE OR REPLACE FUNCTION insert_route(
  p_name         TEXT,
  p_description  TEXT,
  p_geometry_json TEXT
)
RETURNS routes
LANGUAGE plpgsql
AS $$
DECLARE
  result routes;
BEGIN
  INSERT INTO routes (name, description, geometry)
  VALUES (
    p_name,
    p_description,
    ST_GeomFromGeoJSON(p_geometry_json)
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
    INSERT INTO gps_logs (vehicle_id, collection_id, location, accuracy, timestamp)
    VALUES (
      (log_entry->>'vehicleId')::UUID,
      CASE WHEN log_entry->>'collectionId' IS NOT NULL
           THEN (log_entry->>'collectionId')::UUID
           ELSE NULL END,
      ST_GeomFromGeoJSON(log_entry->>'location'),
      (log_entry->>'accuracy')::DOUBLE PRECISION,
      (log_entry->>'timestamp')::TIMESTAMPTZ
    );
  END LOOP;
END;
$$;
