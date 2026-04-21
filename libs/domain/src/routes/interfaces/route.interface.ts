export interface GeoJsonLineString {
  type: 'LineString';
  coordinates: [number, number][];  // [lng, lat][]
}

export interface IRoute {
  id: string;
  name: string;
  description?: string;
  geometry: GeoJsonLineString;
  distanceKm?: number;
  createdAt: Date;
}
