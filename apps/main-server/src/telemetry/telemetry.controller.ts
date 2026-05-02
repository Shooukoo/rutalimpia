import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { TELEMETRY_PATTERNS } from '@app/contracts';
import { GpsQuality } from '@app/domain';
import { RecordTelemetryUseCase } from './application/use-cases/record-telemetry.use-case';
import { GetLatestTelemetryUseCase } from './application/use-cases/get-latest-telemetry.use-case';
import { GetTelemetryHistoryUseCase } from './application/use-cases/get-telemetry-history.use-case';

@Controller()
export class TelemetryController {
  constructor(
    private readonly recordTelemetry: RecordTelemetryUseCase,
    private readonly getLatest: GetLatestTelemetryUseCase,
    private readonly getHistory: GetTelemetryHistoryUseCase,
  ) {}

  /** Handles fire-and-forget emit() from mqtt-bridge (hardware sensors) */
  @EventPattern(TELEMETRY_PATTERNS.RECORD)
  record(@Payload() data: {
    vehicleId: string;
    batteryPct: number;
    gpsQuality: GpsQuality;
    gsmSignalDbm: number;
    gsmConnected: boolean;
    timestamp: string;
  }) {
    return this.recordTelemetry.execute(data);
  }

  @MessagePattern(TELEMETRY_PATTERNS.GET_LATEST)
  latest(@Payload() payload: { vehicleId: string }) {
    return this.getLatest.execute(payload.vehicleId);
  }

  @MessagePattern(TELEMETRY_PATTERNS.GET_HISTORY)
  history(@Payload() payload: { vehicleId: string; from: string; to: string }) {
    return this.getHistory.execute(payload.vehicleId, payload.from, payload.to);
  }
}
