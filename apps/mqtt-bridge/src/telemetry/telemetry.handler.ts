import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { MqttClient } from 'mqtt';
import { TELEMETRY_PATTERNS } from '@app/contracts';
import { GpsQuality } from '@app/domain';
import { MQTT_CLIENT } from '../mqtt/mqtt.module';

const TELEMETRY_TOPIC = 'telemetry/vehicle/+/status';

@Injectable()
export class TelemetryHandler implements OnModuleInit {
  private readonly logger = new Logger(TelemetryHandler.name);

  constructor(
    @Inject(MQTT_CLIENT) private readonly mqtt: MqttClient,
    @Inject('REDIS_SERVICE') private readonly nats: ClientProxy,
  ) {}

  onModuleInit() {
    this.mqtt.subscribe(TELEMETRY_TOPIC, { qos: 1 }, (err) => {
      if (err) {
        this.logger.error(`Failed to subscribe to ${TELEMETRY_TOPIC}`, err.message);
      } else {
        this.logger.log(`Subscribed to MQTT topic: ${TELEMETRY_TOPIC}`);
      }
    });

    this.mqtt.on('message', (topic: string, payload: Buffer) => {
      // Check if it's a telemetry topic
      if (topic.startsWith('telemetry/vehicle/') && topic.endsWith('/status')) {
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

    if (!this.isValidTelemetry(parsed)) {
      this.logger.warn(`Invalid payload on ${topic}: ${raw}`);
      return;
    }

    const data = {
      vehicleId: parsed.vehicleId as string,
      batteryPct: parsed.batteryPct as number,
      gpsQuality: parsed.gpsQuality as GpsQuality,
      gsmSignalDbm: parsed.gsmSignalDbm as number,
      gsmConnected: parsed.gsmConnected as boolean,
      timestamp: parsed.timestamp as string,
    };

    try {
      this.nats.emit(TELEMETRY_PATTERNS.RECORD, data);
      this.logger.log(`Forwarded telemetry for vehicle ${data.vehicleId} → batt:${data.batteryPct}%, sig:${data.gsmSignalDbm}dBm`);
    } catch (err) {
      this.logger.error(`NATS emit failed for vehicle ${data.vehicleId}`, err);
    }
  }

  private isValidTelemetry(data: Record<string, unknown>): boolean {
    return (
      typeof data.vehicleId === 'string' &&
      data.vehicleId.length > 0 &&
      typeof data.batteryPct === 'number' &&
      typeof data.gpsQuality === 'string' &&
      typeof data.gsmSignalDbm === 'number' &&
      typeof data.gsmConnected === 'boolean' &&
      typeof data.timestamp === 'string' &&
      data.timestamp.length > 0
    );
  }
}
