import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { VEHICLES_PATTERNS } from '@app/contracts';
import { CreateVehicleDto } from '@app/domain';
import { CreateVehicleUseCase } from './application/use-cases/create-vehicle.use-case';

@Controller()
export class VehiclesController {
  constructor(private readonly createVehicle: CreateVehicleUseCase) {}

  @MessagePattern(VEHICLES_PATTERNS.CREATE)
  create(@Payload() dto: CreateVehicleDto) {
    return this.createVehicle.execute(dto);
  }
}
