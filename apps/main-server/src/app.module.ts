import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { SupabaseModule } from './_infra/database/supabase.module';
import { RedisModule } from './_infra/cache/redis.module';
import { UsersModule } from './users/users.module';
import { VehiclesModule } from './vehicles/vehicles.module';
import { RoutesModule } from './routes/routes.module';
import { SchedulesModule } from './schedules/schedules.module';
import { CollectionsModule } from './collections/collections.module';
import { GpsModule } from './gps/gps.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    SupabaseModule,
    RedisModule,
    UsersModule,
    VehiclesModule,
    RoutesModule,
    SchedulesModule,
    CollectionsModule,
    GpsModule,
  ],
})
export class AppModule {}
