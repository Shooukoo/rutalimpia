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
        name: 'NATS_SERVICE',
        useFactory: (config: ConfigService) => ({
          transport: Transport.NATS,
          options: {
            servers: [config.get<string>('NATS_URL', 'nats://localhost:4222')],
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
