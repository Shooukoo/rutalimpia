export type VehicleStatus = 'active' | 'maintenance' | 'inactive';

export interface IVehicle {
  id: string;
  economicNumber: string;
  plates: string;
  status: VehicleStatus;
  brand?: string;
  model?: string;
  year?: number;
  createdAt: Date;
}
