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
  timestamp: string;   // ISO 8601
  collectionId?: string;
}
