import { GeoJsonLineString, RouteType } from '../interfaces/route.interface';

export class CreateRouteDto {
  name: string;
  description?: string;
  routeType: RouteType;
  geometry: GeoJsonLineString;
  hasSteepTerrain?: boolean;
  hasNarrowAlleys?: boolean;
  collectionNotes?: string;
}
