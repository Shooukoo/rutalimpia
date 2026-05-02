import { Inject, Injectable } from '@nestjs/common';
import { SHIFT_REPOSITORY } from '../../domain/repositories/shift.repository';
import type { IShiftRepository } from '../../domain/repositories/shift.repository';
import { Shift } from '../../domain/entities/shift.entity';

@Injectable()
export class FindAllShiftsUseCase {
  constructor(@Inject(SHIFT_REPOSITORY) private readonly repo: IShiftRepository) {}

  execute(): Promise<Shift[]> {
    return this.repo.findAll();
  }
}
