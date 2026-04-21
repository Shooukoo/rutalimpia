import { Inject, Injectable } from '@nestjs/common';
import { GpsPingDto } from '@app/domain';
import { GPS_REALTIME_REPOSITORY } from '../../domain/repositories/gps-realtime.repository';
import type { IGpsRealtimeRepository } from '../../domain/repositories/gps-realtime.repository';

@Injectable()
export class RecordGpsPingUseCase {
  constructor(
    @Inject(GPS_REALTIME_REPOSITORY) private readonly realtimeRepo: IGpsRealtimeRepository,
  ) {}

  async execute(dto: GpsPingDto): Promise<void> {
    await this.realtimeRepo.ping(dto);
  }
}
