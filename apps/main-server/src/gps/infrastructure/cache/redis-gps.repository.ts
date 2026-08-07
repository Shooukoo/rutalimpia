import { Inject, Injectable, Logger } from '@nestjs/common';
import Redis from 'ioredis';
import { GeoJsonPoint, GpsPingDto, RawPing } from '@app/domain';
import { IGpsRealtimeRepository } from '../../domain/repositories/gps-realtime.repository';

@Injectable()
export class RedisGpsRepository implements IGpsRealtimeRepository {
  private readonly logger = new Logger(RedisGpsRepository.name);

  constructor(@Inject('REDIS_CLIENT') private readonly redis: Redis) {}

  async ping(dto: GpsPingDto): Promise<void> {
    const payload = JSON.stringify({
      lat: dto.lat,
      lng: dto.lng,
      accuracy: dto.accuracy,
      batteryPct: dto.batteryPct,
      gpsQuality: dto.gpsQuality,
      gsmSignalDbm: dto.gsmSignalDbm,
      timestamp: dto.timestamp,
      collectionId: dto.collectionId,
      truckCapacity: dto.truckCapacity,
      event: dto.event,
    });
    const posKey    = `vehicle:${dto.vehicleId}:position`;
    const bufferKey = `vehicle:${dto.vehicleId}:buffer`;
    await this.redis.set(posKey, payload, 'EX', 3600);
    await this.redis.lpush(bufferKey, payload);
    await this.redis.expire(bufferKey, 3600);
  }

  async getLive(): Promise<Record<string, GeoJsonPoint>> {
    const keys = await this.redis.keys('vehicle:*:position');
    if (keys.length === 0) return {};
    const values = await this.redis.mget(...keys);
    const result: Record<string, GeoJsonPoint> = {};
    keys.forEach((key, i) => {
      const raw = values[i];
      if (!raw) return;
      const { lat, lng } = JSON.parse(raw) as { lat: number; lng: number };
      const vehicleId = key.split(':')[1];
      result[vehicleId] = { type: 'Point', coordinates: [lng, lat] };
    });
    return result;
  }

  async getBufferedVehicleIds(): Promise<string[]> {
    const keys = await this.redis.keys('vehicle:*:buffer');
    return keys.map(k => k.slice('vehicle:'.length, k.length - ':buffer'.length));
  }

  async snapshotBuffer(vehicleId: string): Promise<{ count: number; pings: RawPing[] }> {
    const key = `vehicle:${vehicleId}:buffer`;
    const count = await this.redis.llen(key);
    if (count === 0) return { count: 0, pings: [] };
    const raw = await this.redis.lrange(key, 0, count - 1);
    const pings = raw.flatMap(r => {
      try {
        return [JSON.parse(r) as RawPing];
      } catch {
        this.logger.warn(`Skipping malformed GPS buffer entry: ${r}`);
        return [];
      }
    });
    return { count, pings };
  }

  async trimBuffer(vehicleId: string, count: number): Promise<void> {
    await this.redis.ltrim(`vehicle:${vehicleId}:buffer`, count, -1);
  }
}
