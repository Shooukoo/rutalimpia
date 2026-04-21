import { GeoJsonPoint, GpsPingDto, RawPing } from '@app/domain';

export const GPS_REALTIME_REPOSITORY = 'GPS_REALTIME_REPOSITORY';

export interface IGpsRealtimeRepository {
  ping(dto: GpsPingDto): Promise<void>;
  getLive(): Promise<Record<string, GeoJsonPoint>>;
  getBufferedVehicleIds(): Promise<string[]>;
  snapshotBuffer(vehicleId: string): Promise<{ count: number; pings: RawPing[] }>;
  trimBuffer(vehicleId: string, count: number): Promise<void>;
}
