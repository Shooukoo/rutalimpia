import { Module } from '@nestjs/common';
import { VEHICLE_REPOSITORY } from './domain/repositories/vehicle.repository';
import { SupabaseVehicleRepository } from './infrastructure/persistence/supabase-vehicle.repository';

@Module({
  providers: [{ provide: VEHICLE_REPOSITORY, useClass: SupabaseVehicleRepository }],
  exports: [VEHICLE_REPOSITORY],
})
export class VehiclesModule {}
