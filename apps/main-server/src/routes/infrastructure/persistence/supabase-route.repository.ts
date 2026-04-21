import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { CreateRouteDto, GeoJsonLineString, IRoute } from '@app/domain';
import { IRouteRepository } from '../../domain/repositories/route.repository';
import { Route } from '../../domain/entities/route.entity';

@Injectable()
export class SupabaseRouteRepository implements IRouteRepository {
  constructor(@Inject('SUPABASE_CLIENT') private readonly supabase: SupabaseClient) {}

  async create(dto: CreateRouteDto): Promise<Route> {
    // Uses RPC because PostgREST cannot pass geometry in .insert() directly
    const { data, error } = await this.supabase.rpc('insert_route', {
      p_name: dto.name,
      p_description: dto.description ?? null,
      p_geometry_json: JSON.stringify(dto.geometry),
    });
    this.handleError(error);
    return this.fetchById(data.id);
  }

  async findById(id: string): Promise<Route | null> {
    const { data, error } = await this.supabase
      .from('routes')
      .select('id, name, description, distance_km, created_at, ST_AsGeoJSON(geometry)::json as geometry_json')
      .eq('id', id)
      .maybeSingle();
    this.handleError(error);
    return data ? new Route(this.toEntity(data as unknown as Record<string, unknown>)) : null;
  }

  async findAll(): Promise<Route[]> {
    const { data, error } = await this.supabase
      .from('routes')
      .select('id, name, description, distance_km, created_at, ST_AsGeoJSON(geometry)::json as geometry_json')
      .order('created_at', { ascending: false });
    this.handleError(error);
    return ((data ?? []) as unknown as Record<string, unknown>[]).map((r) => new Route(this.toEntity(r)));
  }

  async update(id: string, partial: Partial<IRoute>): Promise<Route> {
    const patch: Record<string, unknown> = {};
    if (partial.name)        patch.name        = partial.name;
    if (partial.description !== undefined) patch.description = partial.description;
    const { error } = await this.supabase.from('routes').update(patch).eq('id', id);
    this.handleError(error);
    return this.fetchById(id);
  }

  private async fetchById(id: string): Promise<Route> {
    const route = await this.findById(id);
    if (!route) throw new InternalServerErrorException(`Route ${id} not found after write`);
    return route;
  }

  private toEntity(row: Record<string, unknown>): IRoute {
    return {
      id: row.id as string,
      name: row.name as string,
      description: row.description as string | undefined,
      geometry: row.geometry_json as GeoJsonLineString,
      distanceKm: row.distance_km as number | undefined,
      createdAt: new Date(row.created_at as string),
    };
  }

  private handleError(error: { message: string } | null): void {
    if (error) throw new InternalServerErrorException(error.message);
  }
}
