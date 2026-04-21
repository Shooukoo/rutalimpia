import { Inject, Injectable } from '@nestjs/common';
import { IVehicle } from '@app/domain';
import { VEHICLE_REPOSITORY } from '../../domain/repositories/vehicle.repository';
import type { IVehicleRepository } from '../../domain/repositories/vehicle.repository';
import { Vehicle } from '../../domain/entities/vehicle.entity';

@Injectable()
export class UpdateVehicleUseCase {
  constructor(@Inject(VEHICLE_REPOSITORY) private readonly repo: IVehicleRepository) {}

  execute(id: string, partial: Partial<IVehicle>): Promise<Vehicle> {
    return this.repo.update(id, partial);
  }
}
