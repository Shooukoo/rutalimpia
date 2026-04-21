import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { CreateScheduleDto, DayOfWeek, ISchedule } from '@app/domain';
import { IScheduleRepository } from '../../domain/repositories/schedule.repository';
import { Schedule } from '../../domain/entities/schedule.entity';

@Injectable()
export class SupabaseScheduleRepository implements IScheduleRepository {
  constructor(@Inject('SUPABASE_CLIENT') private readonly supabase: SupabaseClient) {}

  async create(dto: CreateScheduleDto): Promise<Schedule> {
    const { data, error } = await this.supabase
      .from('schedules')
      .insert({ route_id: dto.routeId, days_of_week: dto.daysOfWeek, start_time: dto.startTime, end_time: dto.endTime })
      .select()
      .single();
    this.handleError(error);
    return new Schedule(this.toEntity(data));
  }

  async findById(id: string): Promise<Schedule | null> {
    const { data, error } = await this.supabase.from('schedules').select().eq('id', id).maybeSingle();
    this.handleError(error);
    return data ? new Schedule(this.toEntity(data)) : null;
  }

  async findAll(): Promise<Schedule[]> {
    const { data, error } = await this.supabase.from('schedules').select().order('created_at', { ascending: false });
    this.handleError(error);
    return (data ?? []).map((r) => new Schedule(this.toEntity(r)));
  }

  async findToday(dayOfWeek: DayOfWeek): Promise<Schedule[]> {
    // PostgREST array contains operator: cs = "contains"
    const { data, error } = await this.supabase
      .from('schedules')
      .select()
      .filter('days_of_week', 'cs', `{${dayOfWeek}}`);
    this.handleError(error);
    return (data ?? []).map((r) => new Schedule(this.toEntity(r)));
  }

  async update(id: string, partial: Partial<ISchedule>): Promise<Schedule> {
    const patch: Record<string, unknown> = {};
    if (partial.routeId)     patch.route_id     = partial.routeId;
    if (partial.daysOfWeek)  patch.days_of_week = partial.daysOfWeek;
    if (partial.startTime)   patch.start_time   = partial.startTime;
    if (partial.endTime)     patch.end_time     = partial.endTime;
    const { data, error } = await this.supabase.from('schedules').update(patch).eq('id', id).select().single();
    this.handleError(error);
    return new Schedule(this.toEntity(data));
  }

  private toEntity(row: Record<string, unknown>): ISchedule {
    const startTime = (row.start_time as string).slice(0, 5);  // "HH:MM:SS" → "HH:MM"
    const endTime   = (row.end_time   as string).slice(0, 5);
    return {
      id: row.id as string,
      routeId: row.route_id as string,
      daysOfWeek: row.days_of_week as DayOfWeek[],
      startTime,
      endTime,
      createdAt: new Date(row.created_at as string),
    };
  }

  private handleError(error: { message: string } | null): void {
    if (error) throw new InternalServerErrorException(error.message);
  }
}
