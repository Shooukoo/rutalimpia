import { NestFactory } from '@nestjs/core';
import { ClientProxy } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('MqttBridge');
  const app = await NestFactory.createApplicationContext(AppModule);

  // Eagerly connect the NATS client so it's ready when MQTT messages arrive
  const nats = app.get<ClientProxy>('NATS_SERVICE');
  await nats.connect();
  logger.log('NATS client connected');

  logger.log('mqtt-bridge is running');
}
bootstrap();
