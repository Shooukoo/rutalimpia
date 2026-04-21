import { GeoJsonPoint, IGpsLog } from '@app/domain';

export class GpsLog implements IGpsLog {
  id: string;
  vehicleId: string;
  collectionId?: string;
  location: GeoJsonPoint;
  accuracy?: number;
  timestamp: Date;

  constructor(data: IGpsLog) {
    Object.assign(this, data);
  }
}
