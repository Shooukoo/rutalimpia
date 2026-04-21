import { Module } from '@nestjs/common';
import { VEHICLE_REPOSITORY } from './domain/repositories/vehicle.repository';
import { SupabaseVehicleRepository } from './infrastructure/persistence/supabase-vehicle.repository';
import { CreateVehicleUseCase } from './application/use-cases/create-vehicle.use-case';
import { FindVehicleUseCase } from './application/use-cases/find-vehicle.use-case';
import { FindAllVehiclesUseCase } from './application/use-cases/find-all-vehicles.use-case';
import { UpdateVehicleStatusUseCase } from './application/use-cases/update-vehicle-status.use-case';
import { UpdateVehicleUseCase } from './application/use-cases/update-vehicle.use-case';
import { VehiclesController } from './vehicles.controller';

@Module({
  controllers: [VehiclesController],
  providers: [
    { provide: VEHICLE_REPOSITORY, useClass: SupabaseVehicleRepository },
    CreateVehicleUseCase,
    FindVehicleUseCase,
    FindAllVehiclesUseCase,
    UpdateVehicleStatusUseCase,
    UpdateVehicleUseCase,
  ],
  exports: [VEHICLE_REPOSITORY],
})
export class VehiclesModule {}
