import { Inject, Injectable } from '@nestjs/common';
import { VEHICLE_REPOSITORY } from '../../domain/repositories/vehicle.repository';
import type { IVehicleRepository } from '../../domain/repositories/vehicle.repository';
import { Vehicle } from '../../domain/entities/vehicle.entity';

@Injectable()
export class FindAllVehiclesUseCase {
  constructor(@Inject(VEHICLE_REPOSITORY) private readonly repo: IVehicleRepository) {}

  execute(): Promise<Vehicle[]> {
    return this.repo.findAll();
  }
}
