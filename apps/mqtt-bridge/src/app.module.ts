import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MqttModule } from './mqtt/mqtt.module';
import { GpsHandler } from './gps/gps.handler';
import { TelemetryHandler } from './telemetry/telemetry.handler';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ClientsModule.registerAsync([
      {
        name: 'REDIS_SERVICE',
        useFactory: (config: ConfigService) => ({
          transport: Transport.REDIS,
          options: {
            url: config.get<string>('REDIS_URL', 'redis://localhost:6379'),
          },
        }),
        inject: [ConfigService],
      },
    ]),
    MqttModule,
  ],
  providers: [GpsHandler, TelemetryHandler],
})
export class AppModule {}
