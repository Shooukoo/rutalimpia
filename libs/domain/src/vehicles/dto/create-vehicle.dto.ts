import { VehicleType } from '../interfaces/vehicle.interface';

export class CreateVehicleDto {
  economicNumber: string;
  plates: string;
  type: VehicleType;
  capacityTons: number;
  brand?: string;
  model?: string;
  year?: number;
  notes?: string;
}
