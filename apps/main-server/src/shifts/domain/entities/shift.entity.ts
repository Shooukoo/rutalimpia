import { IShift } from '@app/domain';

export class Shift implements IShift {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  createdAt: Date;

  constructor(data: IShift) {
    Object.assign(this, data);
  }
}
