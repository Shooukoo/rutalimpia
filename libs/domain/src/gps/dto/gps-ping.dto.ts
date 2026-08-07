import { GpsQuality } from '../interfaces/gps-log.interface';

export class GpsPingDto {
  vehicleId: string;
  collectionId?: string;
  lat: number;
  lng: number;
  accuracy?: number;
  batteryPct: number;
  gpsQuality: GpsQuality;
  gsmSignalDbm: number;
  timestamp: string;  // ISO 8601
  truckCapacity?: 'vacio' | 'algo_lleno' | 'medio' | 'lleno';
  event?: string;
}
