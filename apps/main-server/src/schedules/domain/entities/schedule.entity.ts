import { DayOfWeek, ISchedule } from '@app/domain';

export class Schedule implements ISchedule {
  id: string;
  routeId: string;
  daysOfWeek: DayOfWeek[];
  startTime: string;
  endTime: string;
  createdAt: Date;

  constructor(data: ISchedule) {
    Object.assign(this, data);
  }
}
