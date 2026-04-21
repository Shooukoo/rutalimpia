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
