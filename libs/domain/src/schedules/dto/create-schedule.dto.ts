import { DayOfWeek } from '../interfaces/schedule.interface';

export class CreateScheduleDto {
  routeId: string;
  daysOfWeek: DayOfWeek[];
  startTime: string;
  endTime: string;
}
