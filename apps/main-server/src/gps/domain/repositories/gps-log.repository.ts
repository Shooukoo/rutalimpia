import { GpsLog } from '../entities/gps-log.entity';

export const GPS_LOG_REPOSITORY = 'GPS_LOG_REPOSITORY';

export interface IGpsLogRepository {
  flush(logs: GpsLog[]): Promise<void>;
  getHistory(vehicleId: string, from: Date, to: Date): Promise<GpsLog[]>;
}
