import { GeoJsonLineString, IRoute, RouteType } from '@app/domain';

export class Route implements IRoute {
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

  constructor(data: IRoute) {
    Object.assign(this, data);
  }
}
