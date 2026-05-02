export type RouteType = 'residential' | 'market' | 'commercial' | 'rural';

export interface GeoJsonLineString {
  type: 'LineString';
  coordinates: [number, number][];  // [lng, lat][]
}

export interface IRoute {
  id: string;
  name: string;
  description?: string;
  routeType: RouteType;
  geometry: GeoJsonLineString;
  distanceKm?: number;
  hasSteepTerrain: boolean;
  hasNarrowAlleys: boolean;
  collectionNotes?: string;
  isActive: boolean;
  createdAt: Date;
}
