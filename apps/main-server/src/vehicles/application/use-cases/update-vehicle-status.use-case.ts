import { Inject, Injectable } from '@nestjs/common';
import { VehicleStatus } from '@app/domain';
import { VEHICLE_REPOSITORY } from '../../domain/repositories/vehicle.repository';
import type { IVehicleRepository } from '../../domain/repositories/vehicle.repository';
import { Vehicle } from '../../domain/entities/vehicle.entity';

@Injectable()
export class UpdateVehicleStatusUseCase {
  constructor(@Inject(VEHICLE_REPOSITORY) private readonly repo: IVehicleRepository) {}

  execute(id: string, status: VehicleStatus): Promise<Vehicle> {
    return this.repo.updateStatus(id, status);
  }
}
