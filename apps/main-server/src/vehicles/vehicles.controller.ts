import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { VEHICLES_PATTERNS } from '@app/contracts';
import { CreateVehicleDto, IVehicle, VehicleStatus } from '@app/domain';
import { CreateVehicleUseCase } from './application/use-cases/create-vehicle.use-case';
import { FindVehicleUseCase } from './application/use-cases/find-vehicle.use-case';
import { FindAllVehiclesUseCase } from './application/use-cases/find-all-vehicles.use-case';
import { UpdateVehicleStatusUseCase } from './application/use-cases/update-vehicle-status.use-case';
import { UpdateVehicleUseCase } from './application/use-cases/update-vehicle.use-case';

@Controller()
export class VehiclesController {
  constructor(
    private readonly createVehicle: CreateVehicleUseCase,
    private readonly findVehicle: FindVehicleUseCase,
    private readonly findAllVehicles: FindAllVehiclesUseCase,
    private readonly updateStatus: UpdateVehicleStatusUseCase,
    private readonly updateVehicle: UpdateVehicleUseCase,
  ) {}

  @MessagePattern(VEHICLES_PATTERNS.CREATE)
  create(@Payload() dto: CreateVehicleDto) {
    return this.createVehicle.execute(dto);
  }

  @MessagePattern(VEHICLES_PATTERNS.FIND_ONE)
  findOne(@Payload() payload: { id: string }) {
    return this.findVehicle.execute(payload.id);
  }

  @MessagePattern(VEHICLES_PATTERNS.FIND_ALL)
  findAll() {
    return this.findAllVehicles.execute();
  }

  @MessagePattern(VEHICLES_PATTERNS.UPDATE_STATUS)
  updateVehicleStatus(@Payload() payload: { id: string; status: VehicleStatus }) {
    return this.updateStatus.execute(payload.id, payload.status);
  }

  @MessagePattern(VEHICLES_PATTERNS.UPDATE)
  update(@Payload() payload: { id: string; data: Partial<IVehicle> }) {
    return this.updateVehicle.execute(payload.id, payload.data);
  }
}
