import { IVehicle, VehicleStatus, VehicleType } from '@app/domain';

export class Vehicle implements IVehicle {
  id: string;
  economicNumber: string;
  plates: string;
  type: VehicleType;
  status: VehicleStatus;
  brand?: string;
  model?: string;
  year?: number;
  capacityTons: number;
  notes?: string;
  createdAt: Date;

  constructor(data: IVehicle) {
    Object.assign(this, data);
  }
}
