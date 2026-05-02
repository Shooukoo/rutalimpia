import { GpsQuality } from '../../gps/interfaces/gps-log.interface';

export interface IDeviceTelemetry {
  id: string;
  vehicleId: string;
  batteryPct: number;       // 0-100
  gpsQuality: GpsQuality;
  gsmSignalDbm: number;     // RSSI in dBm (e.g. -50 excellent, -110 poor)
  gsmConnected: boolean;
  timestamp: Date;
}
