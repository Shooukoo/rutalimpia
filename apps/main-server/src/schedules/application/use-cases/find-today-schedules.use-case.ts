import { Inject, Injectable } from '@nestjs/common';
import { DayOfWeek } from '@app/domain';
import { SCHEDULE_REPOSITORY } from '../../domain/repositories/schedule.repository';
import type { IScheduleRepository } from '../../domain/repositories/schedule.repository';
import { Schedule } from '../../domain/entities/schedule.entity';

@Injectable()
export class FindTodaySchedulesUseCase {
  constructor(@Inject(SCHEDULE_REPOSITORY) private readonly repo: IScheduleRepository) {}

  execute(): Promise<Schedule[]> {
    const today = new Date().getDay() as DayOfWeek;
    return this.repo.findToday(today);
  }
}
