import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { CreateShiftDto, IShift } from '@app/domain';
import { IShiftRepository } from '../../domain/repositories/shift.repository';
import { Shift } from '../../domain/entities/shift.entity';

@Injectable()
export class SupabaseShiftRepository implements IShiftRepository {
  constructor(@Inject('SUPABASE_CLIENT') private readonly supabase: SupabaseClient) {}

  async create(dto: CreateShiftDto): Promise<Shift> {
    const { data, error } = await this.supabase
      .from('shifts')
      .insert({ name: dto.name, start_time: dto.startTime, end_time: dto.endTime })
      .select()
      .single();
    this.handleError(error);
    return new Shift(this.toEntity(data));
  }

  async findById(id: string): Promise<Shift | null> {
    const { data, error } = await this.supabase.from('shifts').select().eq('id', id).maybeSingle();
    this.handleError(error);
    return data ? new Shift(this.toEntity(data)) : null;
  }

  async findAll(): Promise<Shift[]> {
    const { data, error } = await this.supabase.from('shifts').select().order('created_at', { ascending: true });
    this.handleError(error);
    return (data ?? []).map((r) => new Shift(this.toEntity(r)));
  }

  async update(id: string, partial: Partial<IShift>): Promise<Shift> {
    const patch: Record<string, unknown> = {};
    if (partial.name)      patch.name       = partial.name;
    if (partial.startTime) patch.start_time = partial.startTime;
    if (partial.endTime)   patch.end_time   = partial.endTime;
    const { data, error } = await this.supabase.from('shifts').update(patch).eq('id', id).select().single();
    this.handleError(error);
    return new Shift(this.toEntity(data));
  }

  private toEntity(row: Record<string, unknown>): IShift {
    const startTime = (row.start_time as string).slice(0, 5);  // "HH:MM:SS" → "HH:MM"
    const endTime   = (row.end_time   as string).slice(0, 5);
    return {
      id: row.id as string,
      name: row.name as string,
      startTime,
      endTime,
      createdAt: new Date(row.created_at as string),
    };
  }

  private handleError(error: { message: string } | null): void {
    if (error) throw new InternalServerErrorException(error.message);
  }
}
