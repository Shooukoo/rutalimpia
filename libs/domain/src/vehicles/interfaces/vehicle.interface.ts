export type VehicleType = 'simple' | 'compactor';
export type VehicleStatus = 'active' | 'maintenance' | 'inactive';

export interface IVehicle {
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
}
