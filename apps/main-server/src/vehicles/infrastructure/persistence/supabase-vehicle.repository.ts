import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { CreateVehicleDto, IVehicle, VehicleStatus, VehicleType } from '@app/domain';
import { IVehicleRepository } from '../../domain/repositories/vehicle.repository';
import { Vehicle } from '../../domain/entities/vehicle.entity';

@Injectable()
export class SupabaseVehicleRepository implements IVehicleRepository {
  constructor(@Inject('SUPABASE_CLIENT') private readonly supabase: SupabaseClient) {}

  async create(dto: CreateVehicleDto): Promise<Vehicle> {
    const { data, error } = await this.supabase
      .from('vehicles')
      .insert({
        economic_number: dto.economicNumber,
        plates: dto.plates,
        type: dto.type,
        capacity_tons: dto.capacityTons,
        brand: dto.brand,
        model: dto.model,
        year: dto.year,
        notes: dto.notes,
      })
      .select()
      .single();
    this.handleError(error);
    return new Vehicle(this.toEntity(data));
  }

  async findById(id: string): Promise<Vehicle | null> {
    const { data, error } = await this.supabase.from('vehicles').select().eq('id', id).maybeSingle();
    this.handleError(error);
    return data ? new Vehicle(this.toEntity(data)) : null;
  }

  async findAll(): Promise<Vehicle[]> {
    const { data, error } = await this.supabase.from('vehicles').select().order('created_at', { ascending: false });
    this.handleError(error);
    return (data ?? []).map((r) => new Vehicle(this.toEntity(r)));
  }

  async updateStatus(id: string, status: VehicleStatus): Promise<Vehicle> {
    const { data, error } = await this.supabase.from('vehicles').update({ status }).eq('id', id).select().single();
    this.handleError(error);
    return new Vehicle(this.toEntity(data));
  }

  async update(id: string, partial: Partial<IVehicle>): Promise<Vehicle> {
    const patch: Record<string, unknown> = {};
    if (partial.economicNumber) patch.economic_number = partial.economicNumber;
    if (partial.plates)  patch.plates  = partial.plates;
    if (partial.type)    patch.type    = partial.type;
    if (partial.brand !== undefined)  patch.brand  = partial.brand;
    if (partial.model !== undefined)  patch.model  = partial.model;
    if (partial.year  !== undefined)  patch.year   = partial.year;
    if (partial.capacityTons !== undefined) patch.capacity_tons = partial.capacityTons;
    if (partial.notes !== undefined)  patch.notes  = partial.notes;
    const { data, error } = await this.supabase.from('vehicles').update(patch).eq('id', id).select().single();
    this.handleError(error);
    return new Vehicle(this.toEntity(data));
  }

  private toEntity(row: Record<string, unknown>): IVehicle {
    return {
      id: row.id as string,
      economicNumber: row.economic_number as string,
      plates: row.plates as string,
      type: row.type as VehicleType,
      status: row.status as VehicleStatus,
      brand: row.brand as string | undefined,
      model: row.model as string | undefined,
      year: row.year as number | undefined,
      capacityTons: row.capacity_tons as number,
      notes: row.notes as string | undefined,
      createdAt: new Date(row.created_at as string),
    };
  }

  private handleError(error: { message: string } | null): void {
    if (error) throw new InternalServerErrorException(error.message);
  }
}
