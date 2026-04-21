import { CreateVehicleDto, IVehicle, VehicleStatus } from '@app/domain';
import { Vehicle } from '../entities/vehicle.entity';

export const VEHICLE_REPOSITORY = 'VEHICLE_REPOSITORY';

export interface IVehicleRepository {
  create(dto: CreateVehicleDto): Promise<Vehicle>;
  findById(id: string): Promise<Vehicle | null>;
  findAll(): Promise<Vehicle[]>;
  updateStatus(id: string, status: VehicleStatus): Promise<Vehicle>;
  update(id: string, partial: Partial<IVehicle>): Promise<Vehicle>;
}
