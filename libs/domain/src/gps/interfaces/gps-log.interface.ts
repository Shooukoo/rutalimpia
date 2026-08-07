export type GpsQuality = 'no_fix' | 'poor' | 'fair' | 'good' | 'excellent';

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
  batteryPct: number;
  gpsQuality: GpsQuality;
  gsmSignalDbm: number;
  timestamp: Date;
  truckCapacity?: 'vacio' | 'algo_lleno' | 'medio' | 'lleno';
  event?: string;
}

export interface RawPing {
  lat: number;
  lng: number;
  accuracy?: number;
  batteryPct: number;
  gpsQuality: GpsQuality;
  gsmSignalDbm: number;
  timestamp: string;   // ISO 8601
  collectionId?: string;
  truckCapacity?: 'vacio' | 'algo_lleno' | 'medio' | 'lleno';
  event?: string;
}
