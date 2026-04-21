import { GeoJsonPoint, GpsPingDto } from '@app/domain';

export const GPS_REALTIME_REPOSITORY = 'GPS_REALTIME_REPOSITORY';

export interface IGpsRealtimeRepository {
  ping(dto: GpsPingDto): Promise<void>;
  getLive(): Promise<Record<string, GeoJsonPoint>>;
}
