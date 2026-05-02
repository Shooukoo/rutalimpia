import { Inject, Injectable } from '@nestjs/common';
import { CreateShiftDto } from '@app/domain';
import { SHIFT_REPOSITORY } from '../../domain/repositories/shift.repository';
import type { IShiftRepository } from '../../domain/repositories/shift.repository';
import { Shift } from '../../domain/entities/shift.entity';

@Injectable()
export class CreateShiftUseCase {
  constructor(@Inject(SHIFT_REPOSITORY) private readonly repo: IShiftRepository) {}

  execute(dto: CreateShiftDto): Promise<Shift> {
    return this.repo.create(dto);
  }
}
