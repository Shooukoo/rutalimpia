import { Inject, Injectable } from '@nestjs/common';
import { SHIFT_REPOSITORY } from '../../domain/repositories/shift.repository';
import type { IShiftRepository } from '../../domain/repositories/shift.repository';
import { Shift } from '../../domain/entities/shift.entity';

@Injectable()
export class FindShiftUseCase {
  constructor(@Inject(SHIFT_REPOSITORY) private readonly repo: IShiftRepository) {}

  execute(id: string): Promise<Shift | null> {
    return this.repo.findById(id);
  }
}
