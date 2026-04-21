import { Inject, Injectable } from '@nestjs/common';
import { CreateScheduleDto } from '@app/domain';
import { SCHEDULE_REPOSITORY } from '../../domain/repositories/schedule.repository';
import type { IScheduleRepository } from '../../domain/repositories/schedule.repository';
import { Schedule } from '../../domain/entities/schedule.entity';

@Injectable()
export class CreateScheduleUseCase {
  constructor(@Inject(SCHEDULE_REPOSITORY) private readonly repo: IScheduleRepository) {}

  execute(dto: CreateScheduleDto): Promise<Schedule> {
    return this.repo.create(dto);
  }
}
