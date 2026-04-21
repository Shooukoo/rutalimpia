export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface ISchedule {
  id: string;
  routeId: string;
  daysOfWeek: DayOfWeek[];
  startTime: string;  // "HH:mm"
  endTime: string;    // "HH:mm"
  createdAt: Date;
}
