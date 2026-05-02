import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { SHIFTS_PATTERNS } from '@app/contracts';
import { CreateShiftDto, IShift } from '@app/domain';
import { CreateShiftUseCase } from './application/use-cases/create-shift.use-case';
import { FindShiftUseCase } from './application/use-cases/find-shift.use-case';
import { FindAllShiftsUseCase } from './application/use-cases/find-all-shifts.use-case';
import { UpdateShiftUseCase } from './application/use-cases/update-shift.use-case';

@Controller()
export class ShiftsController {
  constructor(
    private readonly createShift: CreateShiftUseCase,
    private readonly findShift: FindShiftUseCase,
    private readonly findAllShifts: FindAllShiftsUseCase,
    private readonly updateShift: UpdateShiftUseCase,
  ) {}

  @MessagePattern(SHIFTS_PATTERNS.CREATE)
  create(@Payload() dto: CreateShiftDto) {
    return this.createShift.execute(dto);
  }

  @MessagePattern(SHIFTS_PATTERNS.FIND_ONE)
  findOne(@Payload() payload: { id: string }) {
    return this.findShift.execute(payload.id);
  }

  @MessagePattern(SHIFTS_PATTERNS.FIND_ALL)
  findAll() {
    return this.findAllShifts.execute();
  }

  @MessagePattern(SHIFTS_PATTERNS.UPDATE)
  update(@Payload() payload: { id: string; data: Partial<IShift> }) {
    return this.updateShift.execute(payload.id, payload.data);
  }
}
