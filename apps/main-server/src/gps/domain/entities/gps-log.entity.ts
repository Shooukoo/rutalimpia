import { GeoJsonPoint, GpsQuality, IGpsLog } from '@app/domain';

export class GpsLog implements IGpsLog {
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

  constructor(data: IGpsLog) {
    Object.assign(this, data);
  }
}
