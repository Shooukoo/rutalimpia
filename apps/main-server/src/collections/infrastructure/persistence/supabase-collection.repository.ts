import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { CollectionStatus, CollectionPriority, CreateCollectionDto, ICollection } from '@app/domain';
import { ICollectionFilters, ICollectionRepository } from '../../domain/repositories/collection.repository';
import { Collection } from '../../domain/entities/collection.entity';

@Injectable()
export class SupabaseCollectionRepository implements ICollectionRepository {
  constructor(@Inject('SUPABASE_CLIENT') private readonly supabase: SupabaseClient) {}

  async create(dto: CreateCollectionDto): Promise<Collection> {
    const { data, error } = await this.supabase
      .from('collections')
      .insert({
        vehicle_id: dto.vehicleId,
        route_id: dto.routeId,
        driver_id: dto.driverId,
        shift_id: dto.shiftId,
        scheduled_date: dto.scheduledDate,
        priority: dto.priority ?? 'normal',
        notes: dto.notes,
      })
      .select()
      .single();
    this.handleError(error);
    return new Collection(this.toEntity(data));
  }

  async findById(id: string): Promise<Collection | null> {
    const { data, error } = await this.supabase.from('collections').select().eq('id', id).maybeSingle();
    this.handleError(error);
    return data ? new Collection(this.toEntity(data)) : null;
  }

  async findAll(filters?: ICollectionFilters): Promise<Collection[]> {
    let query = this.supabase.from('collections').select().order('created_at', { ascending: false });
    if (filters?.status)    query = query.eq('status', filters.status);
    if (filters?.priority)  query = query.eq('priority', filters.priority);
    if (filters?.driverId)  query = query.eq('driver_id', filters.driverId);
    if (filters?.vehicleId) query = query.eq('vehicle_id', filters.vehicleId);
    if (filters?.shiftId)   query = query.eq('shift_id', filters.shiftId);
    if (filters?.date)      query = query.eq('scheduled_date', filters.date);
    const { data, error } = await query;
    this.handleError(error);
    return (data ?? []).map((r) => new Collection(this.toEntity(r)));
  }

  async findActive(): Promise<Collection[]> {
    return this.findAll({ status: 'in_progress' });
  }

  async start(id: string): Promise<Collection> {
    const { data, error } = await this.supabase
      .from('collections')
      .update({ status: 'in_progress', started_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    this.handleError(error);
    return new Collection(this.toEntity(data));
  }

  async end(id: string): Promise<Collection> {
    const { data, error } = await this.supabase
      .from('collections')
      .update({ status: 'completed', ended_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    this.handleError(error);
    return new Collection(this.toEntity(data));
  }

  async markIncomplete(id: string, reason: string): Promise<Collection> {
    const { data, error } = await this.supabase
      .from('collections')
      .update({
        status: 'incomplete',
        ended_at: new Date().toISOString(),
        incomplete_reason: reason,
      })
      .eq('id', id)
      .select()
      .single();
    this.handleError(error);
    return new Collection(this.toEntity(data));
  }

  private toEntity(row: Record<string, unknown>): ICollection {
    return {
      id: row.id as string,
      vehicleId: row.vehicle_id as string,
      routeId: row.route_id as string,
      driverId: row.driver_id as string,
      shiftId: row.shift_id as string,
      status: row.status as CollectionStatus,
      priority: row.priority as CollectionPriority,
      scheduledDate: row.scheduled_date as string,
      startedAt: row.started_at ? new Date(row.started_at as string) : undefined,
      endedAt:   row.ended_at   ? new Date(row.ended_at   as string) : undefined,
      incompleteReason: row.incomplete_reason as string | undefined,
      notes: row.notes as string | undefined,
      createdAt: new Date(row.created_at as string),
    };
  }

  private handleError(error: { message: string } | null): void {
    if (error) throw new InternalServerErrorException(error.message);
  }
}
