import { Inject, Injectable } from '@nestjs/common';
import { CreateVehicleDto } from '@app/domain';
import { VEHICLE_REPOSITORY } from '../../domain/repositories/vehicle.repository';
import type { IVehicleRepository } from '../../domain/repositories/vehicle.repository';
import { Vehicle } from '../../domain/entities/vehicle.entity';

@Injectable()
export class CreateVehicleUseCase {
  constructor(
    @Inject(VEHICLE_REPOSITORY) private readonly vehicleRepo: IVehicleRepository,
  ) {}

  async execute(dto: CreateVehicleDto): Promise<Vehicle> {
    return this.vehicleRepo.create(dto);
  }
}
