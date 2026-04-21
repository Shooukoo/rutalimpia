import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { FirebaseAuthGuard } from './common/guards/firebase-auth.guard';
import { DevAuthGuard } from './common/guards/dev-auth.guard';
import { UsersController } from './users/users.controller';
import { VehiclesController } from './vehicles/vehicles.controller';
import { RoutesController } from './routes/routes.controller';
import { SchedulesController } from './schedules/schedules.controller';
import { CollectionsController } from './collections/collections.controller';
import { GpsController } from './gps/gps.controller';
import { GpsGateway } from './gps/gps.gateway';

const isDev = process.env.NODE_ENV === 'development';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 100 }]),
    ClientsModule.registerAsync([
      {
        name: 'NATS_SERVICE',
        useFactory: (config: ConfigService) => ({
          transport: Transport.NATS,
          options: { servers: [config.get<string>('NATS_URL', 'nats://localhost:4222')] },
        }),
        inject: [ConfigService],
      },
    ]),
  ],
  controllers: [
    UsersController,
    VehiclesController,
    RoutesController,
    SchedulesController,
    CollectionsController,
    GpsController,
  ],
  providers: [
    GpsGateway,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: isDev ? DevAuthGuard : FirebaseAuthGuard },
  ],
})
export class ClientGatewayModule {}
