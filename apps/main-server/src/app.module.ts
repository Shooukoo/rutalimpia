import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { SupabaseModule } from './_infra/database/supabase.module';
import { RedisModule } from './_infra/cache/redis.module';
import { UsersModule } from './users/users.module';
import { VehiclesModule } from './vehicles/vehicles.module';
import { RoutesModule } from './routes/routes.module';
import { ShiftsModule } from './shifts/shifts.module';
import { CollectionsModule } from './collections/collections.module';
import { GpsModule } from './gps/gps.module';
import { TelemetryModule } from './telemetry/telemetry.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    SupabaseModule,
    RedisModule,
    UsersModule,
    VehiclesModule,
    RoutesModule,
    ShiftsModule,
    CollectionsModule,
    GpsModule,
    TelemetryModule,
  ],
})
export class AppModule {}
