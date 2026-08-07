import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { MqttClient } from 'mqtt';
import { GPS_PATTERNS } from '@app/contracts';
import { GpsPingDto } from '@app/domain';
import { MQTT_CLIENT } from '../mqtt/mqtt.module';

const GPS_TOPIC = 'gps/vehicle/+/ping';

@Injectable()
export class GpsHandler implements OnModuleInit {
  private readonly logger = new Logger(GpsHandler.name);

  constructor(
    @Inject(MQTT_CLIENT) private readonly mqtt: MqttClient,
    @Inject('REDIS_SERVICE') private readonly nats: ClientProxy,
  ) {}

  onModuleInit() {
    this.mqtt.subscribe(GPS_TOPIC, { qos: 1 }, (err) => {
      if (err) {
        this.logger.error(`Failed to subscribe to ${GPS_TOPIC}`, err.message);
      } else {
        this.logger.log(`Subscribed to MQTT topic: ${GPS_TOPIC}`);
      }
    });

    this.mqtt.on('message', (topic: string, payload: Buffer) => {
      // Check if it's a GPS topic
      if (topic.startsWith('gps/vehicle/') && topic.endsWith('/ping')) {
        this.handleMessage(topic, payload).catch((err) =>
          this.logger.error(`Unhandled error processing ${topic}`, err),
        );
      }
    });
  }

  private async handleMessage(topic: string, payload: Buffer): Promise<void> {
    const raw = payload.toString();

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(raw);
    } catch {
      this.logger.warn(`Malformed JSON on ${topic}: ${raw}`);
      return;
    }

    if (!this.isValidPing(parsed)) {
      this.logger.warn(`Invalid payload on ${topic}: ${raw}`);
      return;
    }

    const dto: GpsPingDto = {
      vehicleId: parsed.vehicleId as string,
      lat: parsed.lat as number,
      lng: parsed.lng as number,
      accuracy: (parsed.accuracy as number) ?? undefined,
      batteryPct: parsed.batteryPct as number,
      gpsQuality: parsed.gpsQuality as any,
      gsmSignalDbm: parsed.gsmSignalDbm as number,
      timestamp: parsed.timestamp as string,
      collectionId: (parsed.collectionId as string) ?? undefined,
      truckCapacity: (parsed.truckCapacity as any) ?? undefined,
      event: (parsed.event as string) ?? undefined,
    };

    try {
      this.nats.emit(GPS_PATTERNS.PING, dto);
      this.logger.log(`Forwarded ping for vehicle ${dto.vehicleId} → lat:${dto.lat}, lng:${dto.lng}, batt:${dto.batteryPct}%, cap:${dto.truckCapacity}, evt:${dto.event}`);
    } catch (err) {
      this.logger.error(`NATS emit failed for vehicle ${dto.vehicleId}`, err);
    }
  }

  private isValidPing(data: Record<string, unknown>): boolean {
    return (
      typeof data.vehicleId === 'string' &&
      data.vehicleId.length > 0 &&
      typeof data.lat === 'number' &&
      typeof data.lng === 'number' &&
      typeof data.batteryPct === 'number' &&
      typeof data.gpsQuality === 'string' &&
      typeof data.gsmSignalDbm === 'number' &&
      typeof data.timestamp === 'string' &&
      data.timestamp.length > 0
    );
  }
}
