import { Inject, Injectable } from '@nestjs/common';
import { DEVICE_TELEMETRY_REPOSITORY } from '../../domain/repositories/device-telemetry.repository';
import type { IDeviceTelemetryRepository } from '../../domain/repositories/device-telemetry.repository';
import { DeviceTelemetry } from '../../domain/entities/device-telemetry.entity';

@Injectable()
export class GetLatestTelemetryUseCase {
  constructor(
    @Inject(DEVICE_TELEMETRY_REPOSITORY) private readonly repo: IDeviceTelemetryRepository,
  ) {}

  execute(vehicleId: string): Promise<DeviceTelemetry | null> {
    return this.repo.getLatest(vehicleId);
  }
}
