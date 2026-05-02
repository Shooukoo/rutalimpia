import { Inject, Injectable } from '@nestjs/common';
import { GpsQuality, IDeviceTelemetry } from '@app/domain';
import { DEVICE_TELEMETRY_REPOSITORY } from '../../domain/repositories/device-telemetry.repository';
import type { IDeviceTelemetryRepository } from '../../domain/repositories/device-telemetry.repository';
import { DeviceTelemetry } from '../../domain/entities/device-telemetry.entity';

@Injectable()
export class RecordTelemetryUseCase {
  constructor(
    @Inject(DEVICE_TELEMETRY_REPOSITORY) private readonly repo: IDeviceTelemetryRepository,
  ) {}

  async execute(data: {
    vehicleId: string;
    batteryPct: number;
    gpsQuality: GpsQuality;
    gsmSignalDbm: number;
    gsmConnected: boolean;
    timestamp: string;
  }): Promise<void> {
    const telemetry = new DeviceTelemetry({
      id: '',
      vehicleId: data.vehicleId,
      batteryPct: data.batteryPct,
      gpsQuality: data.gpsQuality,
      gsmSignalDbm: data.gsmSignalDbm,
      gsmConnected: data.gsmConnected,
      timestamp: new Date(data.timestamp),
    });
    await this.repo.record(telemetry);
  }
}
