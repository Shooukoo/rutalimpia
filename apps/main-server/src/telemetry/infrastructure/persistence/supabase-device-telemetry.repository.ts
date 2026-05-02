import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { GpsQuality, IDeviceTelemetry } from '@app/domain';
import { IDeviceTelemetryRepository } from '../../domain/repositories/device-telemetry.repository';
import { DeviceTelemetry } from '../../domain/entities/device-telemetry.entity';

@Injectable()
export class SupabaseDeviceTelemetryRepository implements IDeviceTelemetryRepository {
  constructor(@Inject('SUPABASE_CLIENT') private readonly supabase: SupabaseClient) {}

  async record(telemetry: DeviceTelemetry): Promise<void> {
    const { error } = await this.supabase
      .from('device_telemetry')
      .insert({
        vehicle_id: telemetry.vehicleId,
        battery_pct: telemetry.batteryPct,
        gps_quality: telemetry.gpsQuality,
        gsm_signal_dbm: telemetry.gsmSignalDbm,
        gsm_connected: telemetry.gsmConnected,
        timestamp: telemetry.timestamp.toISOString(),
      });
    this.handleError(error);
  }

  async getLatest(vehicleId: string): Promise<DeviceTelemetry | null> {
    const { data, error } = await this.supabase
      .from('device_telemetry')
      .select()
      .eq('vehicle_id', vehicleId)
      .order('timestamp', { ascending: false })
      .limit(1)
      .maybeSingle();
    this.handleError(error);
    return data ? new DeviceTelemetry(this.toEntity(data)) : null;
  }

  async getHistory(vehicleId: string, from: Date, to: Date): Promise<DeviceTelemetry[]> {
    const { data, error } = await this.supabase
      .from('device_telemetry')
      .select()
      .eq('vehicle_id', vehicleId)
      .gte('timestamp', from.toISOString())
      .lte('timestamp', to.toISOString())
      .order('timestamp', { ascending: true });
    this.handleError(error);
    return (data ?? []).map((r) => new DeviceTelemetry(this.toEntity(r)));
  }

  private toEntity(row: Record<string, unknown>): IDeviceTelemetry {
    return {
      id: row.id as string,
      vehicleId: row.vehicle_id as string,
      batteryPct: row.battery_pct as number,
      gpsQuality: row.gps_quality as GpsQuality,
      gsmSignalDbm: row.gsm_signal_dbm as number,
      gsmConnected: row.gsm_connected as boolean,
      timestamp: new Date(row.timestamp as string),
    };
  }

  private handleError(error: { message: string } | null): void {
    if (error) throw new InternalServerErrorException(error.message);
  }
}
