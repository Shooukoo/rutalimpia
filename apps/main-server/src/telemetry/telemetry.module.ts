import { Module } from '@nestjs/common';
import { DEVICE_TELEMETRY_REPOSITORY } from './domain/repositories/device-telemetry.repository';
import { SupabaseDeviceTelemetryRepository } from './infrastructure/persistence/supabase-device-telemetry.repository';
import { RecordTelemetryUseCase } from './application/use-cases/record-telemetry.use-case';
import { GetLatestTelemetryUseCase } from './application/use-cases/get-latest-telemetry.use-case';
import { GetTelemetryHistoryUseCase } from './application/use-cases/get-telemetry-history.use-case';
import { TelemetryController } from './telemetry.controller';

@Module({
  controllers: [TelemetryController],
  providers: [
    { provide: DEVICE_TELEMETRY_REPOSITORY, useClass: SupabaseDeviceTelemetryRepository },
    RecordTelemetryUseCase,
    GetLatestTelemetryUseCase,
    GetTelemetryHistoryUseCase,
  ],
  exports: [DEVICE_TELEMETRY_REPOSITORY],
})
export class TelemetryModule {}
