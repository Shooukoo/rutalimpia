import { Module } from '@nestjs/common';
import { GPS_REALTIME_REPOSITORY } from './domain/repositories/gps-realtime.repository';
import { GPS_LOG_REPOSITORY } from './domain/repositories/gps-log.repository';
import { RedisGpsRepository } from './infrastructure/cache/redis-gps.repository';
import { SupabaseGpsLogRepository } from './infrastructure/persistence/supabase-gps-log.repository';
import { GpsFlushService } from './application/gps-flush.service';
import { RecordGpsPingUseCase } from './application/use-cases/record-gps-ping.use-case';
import { GetLiveGpsUseCase } from './application/use-cases/get-live-gps.use-case';
import { GetGpsHistoryUseCase } from './application/use-cases/get-gps-history.use-case';
import { GpsController } from './gps.controller';
import { AiAnalysisModule } from '../ai-analysis/ai-analysis.module';

@Module({
  imports: [AiAnalysisModule],
  controllers: [GpsController],
  providers: [
    { provide: GPS_REALTIME_REPOSITORY, useClass: RedisGpsRepository },
    { provide: GPS_LOG_REPOSITORY,      useClass: SupabaseGpsLogRepository },
    GpsFlushService,
    RecordGpsPingUseCase,
    GetLiveGpsUseCase,
    GetGpsHistoryUseCase,
  ],
  exports: [GPS_REALTIME_REPOSITORY, GPS_LOG_REPOSITORY],
})
export class GpsModule {}
