import { IVehicle, VehicleStatus } from '@app/domain';

export class Vehicle implements IVehicle {
  id: string;
  economicNumber: string;
  plates: string;
  status: VehicleStatus;
  brand?: string;
  model?: string;
  year?: number;
  createdAt: Date;

  constructor(data: IVehicle) {
    Object.assign(this, data);
  }
}
