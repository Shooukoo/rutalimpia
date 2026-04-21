import { Inject, Injectable } from '@nestjs/common';
import { GeoJsonPoint } from '@app/domain';
import { GPS_REALTIME_REPOSITORY } from '../../domain/repositories/gps-realtime.repository';
import type { IGpsRealtimeRepository } from '../../domain/repositories/gps-realtime.repository';

@Injectable()
export class GetLiveGpsUseCase {
  constructor(@Inject(GPS_REALTIME_REPOSITORY) private readonly realtimeRepo: IGpsRealtimeRepository) {}

  execute(): Promise<Record<string, GeoJsonPoint>> {
    return this.realtimeRepo.getLive();
  }
}
