import { GpsQuality, IDeviceTelemetry } from '@app/domain';

export class DeviceTelemetry implements IDeviceTelemetry {
  id: string;
  vehicleId: string;
  batteryPct: number;
  gpsQuality: GpsQuality;
  gsmSignalDbm: number;
  gsmConnected: boolean;
  timestamp: Date;

  constructor(data: IDeviceTelemetry) {
    Object.assign(this, data);
  }
}
