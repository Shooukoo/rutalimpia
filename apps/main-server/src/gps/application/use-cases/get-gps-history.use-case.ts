import { Inject, Injectable } from '@nestjs/common';
import { GPS_LOG_REPOSITORY } from '../../domain/repositories/gps-log.repository';
import type { IGpsLogRepository } from '../../domain/repositories/gps-log.repository';
import { GpsLog } from '../../domain/entities/gps-log.entity';

@Injectable()
export class GetGpsHistoryUseCase {
  constructor(@Inject(GPS_LOG_REPOSITORY) private readonly logRepo: IGpsLogRepository) {}

  execute(vehicleId: string, from: string, to: string): Promise<GpsLog[]> {
    return this.logRepo.getHistory(vehicleId, new Date(from), new Date(to));
  }
}
