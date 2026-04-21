import { Inject, Injectable } from '@nestjs/common';
import { ISchedule } from '@app/domain';
import { SCHEDULE_REPOSITORY } from '../../domain/repositories/schedule.repository';
import type { IScheduleRepository } from '../../domain/repositories/schedule.repository';
import { Schedule } from '../../domain/entities/schedule.entity';

@Injectable()
export class UpdateScheduleUseCase {
  constructor(@Inject(SCHEDULE_REPOSITORY) private readonly repo: IScheduleRepository) {}

  execute(id: string, partial: Partial<ISchedule>): Promise<Schedule> {
    return this.repo.update(id, partial);
  }
}
