import { GeoJsonLineString, IRoute } from '@app/domain';

export class Route implements IRoute {
  id: string;
  name: string;
  description?: string;
  geometry: GeoJsonLineString;
  distanceKm?: number;
  createdAt: Date;

  constructor(data: IRoute) {
    Object.assign(this, data);
  }
}
