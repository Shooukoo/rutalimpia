import { Inject, Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import type { IGpsRealtimeRepository } from '../domain/repositories/gps-realtime.repository';
import { GPS_REALTIME_REPOSITORY } from '../domain/repositories/gps-realtime.repository';
import type { IGpsLogRepository } from '../domain/repositories/gps-log.repository';
import { GPS_LOG_REPOSITORY } from '../domain/repositories/gps-log.repository';

@Injectable()
export class GpsFlushService {
  constructor(
    @Inject(GPS_REALTIME_REPOSITORY) private readonly realtimeRepo: IGpsRealtimeRepository,
    @Inject(GPS_LOG_REPOSITORY)      private readonly logRepo: IGpsLogRepository,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async flushGpsBuffer(): Promise<void> {
    // TODO Paso 4: drain vehicle:*:buffer keys → parse GpsLog[] → logRepo.flush()
  }
}
