import { CreateScheduleDto, DayOfWeek, ISchedule } from '@app/domain';
import { Schedule } from '../entities/schedule.entity';

export const SCHEDULE_REPOSITORY = 'SCHEDULE_REPOSITORY';

export interface IScheduleRepository {
  create(dto: CreateScheduleDto): Promise<Schedule>;
  findById(id: string): Promise<Schedule | null>;
  findAll(): Promise<Schedule[]>;
  findToday(dayOfWeek: DayOfWeek): Promise<Schedule[]>;
  update(id: string, partial: Partial<ISchedule>): Promise<Schedule>;
}
