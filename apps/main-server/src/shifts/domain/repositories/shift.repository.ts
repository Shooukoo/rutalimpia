import { CreateShiftDto, IShift } from '@app/domain';
import { Shift } from '../entities/shift.entity';

export const SHIFT_REPOSITORY = 'SHIFT_REPOSITORY';

export interface IShiftRepository {
  create(dto: CreateShiftDto): Promise<Shift>;
  findById(id: string): Promise<Shift | null>;
  findAll(): Promise<Shift[]>;
  update(id: string, partial: Partial<IShift>): Promise<Shift>;
}
