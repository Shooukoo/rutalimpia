import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

import { SupabaseModule } from './_infra/database/supabase.module';
import { RedisModule } from './_infra/cache/redis.module';
import { UsersModule } from './users/users.module';
import { VehiclesModule } from './vehicles/vehicles.module';
import { RoutesModule } from './routes/routes.module';
import { ShiftsModule } from './shifts/shifts.module';
import { CollectionsModule } from './collections/collections.module';
import { GpsModule } from './gps/gps.module';
import { TelemetryModule } from './telemetry/telemetry.module';
import { AiAnalysisModule } from './ai-analysis/ai-analysis.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    // Rate Limiting: Máximo 100 peticiones por minuto por IP (Protección DDoS / Bots)
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 100,
    }]),
    SupabaseModule,
    RedisModule,
    UsersModule,
    VehiclesModule,
    RoutesModule,
    ShiftsModule,
    CollectionsModule,
    GpsModule,
    TelemetryModule,
    AiAnalysisModule,
  ],
  providers: [
    // Activamos el Rate Limiting de forma global para TODOS los endpoints
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
