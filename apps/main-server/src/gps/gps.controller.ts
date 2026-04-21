import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { GPS_PATTERNS } from '@app/contracts';
import { GpsPingDto } from '@app/domain';
import { RecordGpsPingUseCase } from './application/use-cases/record-gps-ping.use-case';

@Controller()
export class GpsController {
  constructor(private readonly recordPing: RecordGpsPingUseCase) {}

  @MessagePattern(GPS_PATTERNS.PING)
  ping(@Payload() dto: GpsPingDto) {
    return this.recordPing.execute(dto);
  }
}
