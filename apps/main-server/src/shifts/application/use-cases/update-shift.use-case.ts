import { Inject, Injectable } from '@nestjs/common';
import { IShift } from '@app/domain';
import { SHIFT_REPOSITORY } from '../../domain/repositories/shift.repository';
import type { IShiftRepository } from '../../domain/repositories/shift.repository';
import { Shift } from '../../domain/entities/shift.entity';

@Injectable()
export class UpdateShiftUseCase {
  constructor(@Inject(SHIFT_REPOSITORY) private readonly repo: IShiftRepository) {}

  execute(id: string, partial: Partial<IShift>): Promise<Shift> {
    return this.repo.update(id, partial);
  }
}
