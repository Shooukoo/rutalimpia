import { Inject, Injectable, Logger } from '@nestjs/common';
import { GpsPingDto } from '@app/domain';
import { GPS_REALTIME_REPOSITORY } from '../../domain/repositories/gps-realtime.repository';
import type { IGpsRealtimeRepository } from '../../domain/repositories/gps-realtime.repository';
import { GPS_LOG_REPOSITORY } from '../../domain/repositories/gps-log.repository';
import type { IGpsLogRepository } from '../../domain/repositories/gps-log.repository';
import { GpsLog } from '../../domain/entities/gps-log.entity';
import { AiAnalysisService } from '../../../ai-analysis/ai-analysis.service';

@Injectable()
export class RecordGpsPingUseCase {
  private readonly logger = new Logger(RecordGpsPingUseCase.name);

  constructor(
    @Inject(GPS_REALTIME_REPOSITORY) private readonly realtimeRepo: IGpsRealtimeRepository,
    @Inject(GPS_LOG_REPOSITORY)      private readonly logRepo: IGpsLogRepository,
    private readonly aiAnalysis: AiAnalysisService,
  ) {}

  async execute(dto: GpsPingDto): Promise<void> {
    // 1. Guardar posición en tiempo real en Redis
    await this.realtimeRepo.ping(dto);

    // 2. Guardar INMEDIATAMENTE en Supabase al recibir cada mensaje MQTT
    try {
      const timestamp = this.safeDate(dto.timestamp);
      const log = new GpsLog({
        id: '',
        vehicleId:    dto.vehicleId,
        collectionId: (dto as any).collectionId,
        location:     { type: 'Point', coordinates: [dto.lng, dto.lat] },
        accuracy:     dto.accuracy,
        batteryPct:   dto.batteryPct ?? 0,
        gpsQuality:   dto.gpsQuality as any,
        gsmSignalDbm: dto.gsmSignalDbm ?? 0,
        timestamp,
        truckCapacity: dto.truckCapacity,
        event:         dto.event,
      });
      await this.logRepo.flush([log]);
      this.logger.log(`[DB] ✅ Ping guardado en Supabase para vehículo ${dto.vehicleId}`);
    } catch (err) {
      // No bloqueamos el flujo: el cron de 1 min actuará como respaldo
      this.logger.warn(`[DB] ⚠️ Fallo guardado directo, el cron de respaldo lo reintentará: ${(err as Error).message}`);
    }

    // 3. Análisis IA en segundo plano para eventos especiales
    if (dto.event || dto.truckCapacity === 'lleno') {
      this.aiAnalysis.analyzeEvent(
        dto.vehicleId,
        dto.event || 'none',
        dto.truckCapacity || 'desconocido',
        dto.lat,
        dto.lng
      ).catch(e => console.error('Error in AI Analysis:', e));
    }
  }

  private safeDate(value: unknown): Date {
    const d = new Date(value as string);
    return isNaN(d.getTime()) ? new Date() : d;
  }
}
