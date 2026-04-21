import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SCHEDULE_REPOSITORY } from '../../domain/repositories/schedule.repository';
import type { IScheduleRepository } from '../../domain/repositories/schedule.repository';
import { Schedule } from '../../domain/entities/schedule.entity';

@Injectable()
export class FindScheduleUseCase {
  constructor(@Inject(SCHEDULE_REPOSITORY) private readonly repo: IScheduleRepository) {}

  async execute(id: string): Promise<Schedule> {
    const schedule = await this.repo.findById(id);
    if (!schedule) throw new NotFoundException(`Schedule ${id} not found`);
    return schedule;
  }
}
