import { Inject, Injectable } from '@nestjs/common';
import { SCHEDULE_REPOSITORY } from '../../domain/repositories/schedule.repository';
import type { IScheduleRepository } from '../../domain/repositories/schedule.repository';
import { Schedule } from '../../domain/entities/schedule.entity';

@Injectable()
export class FindAllSchedulesUseCase {
  constructor(@Inject(SCHEDULE_REPOSITORY) private readonly repo: IScheduleRepository) {}

  execute(): Promise<Schedule[]> {
    return this.repo.findAll();
  }
}
