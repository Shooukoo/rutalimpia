import { Global, Module, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { connect, MqttClient } from 'mqtt';

export const MQTT_CLIENT = 'MQTT_CLIENT';

@Global()
@Module({
  providers: [
    {
      provide: MQTT_CLIENT,
      useFactory: (config: ConfigService): MqttClient => {
        const logger = new Logger('MqttModule');
        const url = config.getOrThrow<string>('MQTT_BROKER_URL');
        const username = config.get<string>('MQTT_USERNAME');
        const password = config.get<string>('MQTT_PASSWORD');

        const client = connect(url, {
          username,
          password,
          clean: false,
          clientId: `rutalimpia-mqtt-bridge-${process.pid}`,
          reconnectPeriod: 5000,
        });

        client.on('connect', () => logger.log(`Connected to MQTT broker at ${url}`));
        client.on('reconnect', () => logger.warn('Reconnecting to MQTT broker...'));
        client.on('error', (err) => logger.error('MQTT connection error', err.message));

        return client;
      },
      inject: [ConfigService],
    },
  ],
  exports: [MQTT_CLIENT],
})
export class MqttModule {}
