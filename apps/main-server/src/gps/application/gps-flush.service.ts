import { Inject, Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { GpsLog } from '../domain/entities/gps-log.entity';
import type { IGpsRealtimeRepository } from '../domain/repositories/gps-realtime.repository';
import { GPS_REALTIME_REPOSITORY } from '../domain/repositories/gps-realtime.repository';
import type { IGpsLogRepository } from '../domain/repositories/gps-log.repository';
import { GPS_LOG_REPOSITORY } from '../domain/repositories/gps-log.repository';

@Injectable()
export class GpsFlushService {
  private readonly logger = new Logger(GpsFlushService.name);

  /** Devuelve la fecha parseada, o la fecha actual si el valor es inválido */
  private safeDate(value: unknown): Date {
    const d = new Date(value as string);
    return isNaN(d.getTime()) ? new Date() : d;
  }

  constructor(
    @Inject(GPS_REALTIME_REPOSITORY) private readonly realtimeRepo: IGpsRealtimeRepository,
    @Inject(GPS_LOG_REPOSITORY)      private readonly logRepo: IGpsLogRepository,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async flushGpsBuffer(): Promise<void> {
    const vehicleIds = await this.realtimeRepo.getBufferedVehicleIds();
    if (vehicleIds.length === 0) return;

    const results = await Promise.allSettled(
      vehicleIds.map(id => this.flushVehicle(id)),
    );

    const flushed = results.filter(r => r.status === 'fulfilled').length;
    const failed  = results.filter(r => r.status === 'rejected').length;
    this.logger.log(`GPS flush: ${flushed} flushed, ${failed} failed`);
  }

  private async flushVehicle(vehicleId: string): Promise<void> {
    const { count, pings } = await this.realtimeRepo.snapshotBuffer(vehicleId);
    if (count === 0) return;

    const logs = pings.map(p => new GpsLog({
      id: '',
      vehicleId,
      collectionId: p.collectionId,
      location: { type: 'Point', coordinates: [p.lng, p.lat] },
      accuracy: p.accuracy,
      batteryPct: p.batteryPct,
      gpsQuality: p.gpsQuality,
      gsmSignalDbm: p.gsmSignalDbm,
      timestamp: this.safeDate(p.timestamp),
      truckCapacity: p.truckCapacity,
      event: p.event,
    }));

    try {
      await this.logRepo.flush(logs);
    } catch (err) {
      this.logger.error(`Flush failed for vehicle ${vehicleId}, retrying next tick`, err);
      throw err;
    }

    try {
      await this.realtimeRepo.trimBuffer(vehicleId, count);
    } catch (trimErr) {
      this.logger.error(`trimBuffer failed for vehicle ${vehicleId} — duplicates possible next tick`, trimErr);
    }
  }
}
