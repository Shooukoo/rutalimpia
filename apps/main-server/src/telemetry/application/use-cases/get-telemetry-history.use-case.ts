import { Inject, Injectable } from '@nestjs/common';
import { DEVICE_TELEMETRY_REPOSITORY } from '../../domain/repositories/device-telemetry.repository';
import type { IDeviceTelemetryRepository } from '../../domain/repositories/device-telemetry.repository';
import { DeviceTelemetry } from '../../domain/entities/device-telemetry.entity';

@Injectable()
export class GetTelemetryHistoryUseCase {
  constructor(
    @Inject(DEVICE_TELEMETRY_REPOSITORY) private readonly repo: IDeviceTelemetryRepository,
  ) {}

  execute(vehicleId: string, from: string, to: string): Promise<DeviceTelemetry[]> {
    return this.repo.getHistory(vehicleId, new Date(from), new Date(to));
  }
}
