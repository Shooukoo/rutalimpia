import { NestFactory } from '@nestjs/core';
import { ClientProxy } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('MqttBridge');
  const app = await NestFactory.createApplicationContext(AppModule);

  // Eagerly connect the Redis client so it's ready when MQTT messages arrive
  const redis = app.get<ClientProxy>('REDIS_SERVICE');
  await redis.connect();
  logger.log('Redis client connected');

  logger.log('mqtt-bridge is running');
}
bootstrap();
