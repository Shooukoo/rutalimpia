import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { GPS_PATTERNS } from '@app/contracts';
import { GpsPingDto } from '@app/domain';
import { RecordGpsPingUseCase } from './application/use-cases/record-gps-ping.use-case';
import { GetLiveGpsUseCase } from './application/use-cases/get-live-gps.use-case';
import { GetGpsHistoryUseCase } from './application/use-cases/get-gps-history.use-case';

@Controller()
export class GpsController {
  constructor(
    private readonly recordPing: RecordGpsPingUseCase,
    private readonly getLive: GetLiveGpsUseCase,
    private readonly getHistory: GetGpsHistoryUseCase,
  ) {}

  @MessagePattern(GPS_PATTERNS.PING)
  ping(@Payload() dto: GpsPingDto) {
    return this.recordPing.execute(dto);
  }

  /** Handles fire-and-forget emit() from mqtt-bridge (hardware sensors) */
  @EventPattern(GPS_PATTERNS.PING)
  pingEvent(@Payload() dto: GpsPingDto) {
    return this.recordPing.execute(dto);
  }

  @MessagePattern(GPS_PATTERNS.GET_LIVE)
  live() {
    return this.getLive.execute();
  }

  @MessagePattern(GPS_PATTERNS.GET_HISTORY)
  history(@Payload() payload: { vehicleId: string; from: string; to: string }) {
    return this.getHistory.execute(payload.vehicleId, payload.from, payload.to);
  }
}
