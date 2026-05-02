import { DeviceTelemetry } from '../entities/device-telemetry.entity';

export const DEVICE_TELEMETRY_REPOSITORY = 'DEVICE_TELEMETRY_REPOSITORY';

export interface IDeviceTelemetryRepository {
  record(telemetry: DeviceTelemetry): Promise<void>;
  getLatest(vehicleId: string): Promise<DeviceTelemetry | null>;
  getHistory(vehicleId: string, from: Date, to: Date): Promise<DeviceTelemetry[]>;
}
