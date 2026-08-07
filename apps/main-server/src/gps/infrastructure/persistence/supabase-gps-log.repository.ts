import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { GeoJsonPoint, GpsQuality, IGpsLog } from '@app/domain';
import { IGpsLogRepository } from '../../domain/repositories/gps-log.repository';
import { GpsLog } from '../../domain/entities/gps-log.entity';

@Injectable()
export class SupabaseGpsLogRepository implements IGpsLogRepository {
  constructor(@Inject('SUPABASE_CLIENT') private readonly supabase: SupabaseClient) {}

  async flush(logs: GpsLog[]): Promise<void> {
    if (logs.length === 0) return;
    const payload = logs.map((l) => ({
      vehicleId:    l.vehicleId,
      collectionId: l.collectionId ?? null,
      location:     JSON.stringify(l.location),
      accuracy:     l.accuracy ?? null,
      batteryPct:   l.batteryPct,
      gpsQuality:   l.gpsQuality,
      gsmSignalDbm: l.gsmSignalDbm,
      timestamp:    l.timestamp.toISOString(),
      truckCapacity: l.truckCapacity ?? null,
      event:        l.event ?? null,
    }));
    const { error } = await this.supabase.rpc('flush_gps_logs', { p_logs: payload });
    this.handleError(error);
  }

  async getHistory(vehicleId: string, from: Date, to: Date): Promise<GpsLog[]> {
    const { data, error } = await this.supabase
      .from('gps_logs')
      .select('id, vehicle_id, collection_id, accuracy, battery_pct, gps_quality, gsm_signal_dbm, timestamp, created_at, ST_AsGeoJSON(location)::json as location_json')
      .eq('vehicle_id', vehicleId)
      .gte('timestamp', from.toISOString())
      .lte('timestamp', to.toISOString())
      .order('timestamp', { ascending: true });
    this.handleError(error);
    return ((data ?? []) as unknown as Record<string, unknown>[]).map((r) => new GpsLog(this.toEntity(r)));
  }

  private toEntity(row: Record<string, unknown>): IGpsLog {
    return {
      id:           row.id as string,
      vehicleId:    row.vehicle_id as string,
      collectionId: row.collection_id as string | undefined,
      location:     row.location_json as GeoJsonPoint,
      accuracy:     row.accuracy as number | undefined,
      batteryPct:   row.battery_pct as number,
      gpsQuality:   row.gps_quality as GpsQuality,
      gsmSignalDbm: row.gsm_signal_dbm as number,
      timestamp:    new Date(row.timestamp as string),
    };
  }

  private handleError(error: { message: string } | null): void {
    if (error) throw new InternalServerErrorException(error.message);
  }
}
