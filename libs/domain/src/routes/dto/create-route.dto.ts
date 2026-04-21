import { GeoJsonLineString } from '../interfaces/route.interface';

export class CreateRouteDto {
  name: string;
  description?: string;
  geometry: GeoJsonLineString;
}
