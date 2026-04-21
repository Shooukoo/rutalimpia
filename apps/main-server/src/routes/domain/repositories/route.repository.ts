import { CreateRouteDto, IRoute } from '@app/domain';
import { Route } from '../entities/route.entity';

export const ROUTE_REPOSITORY = 'ROUTE_REPOSITORY';

export interface IRouteRepository {
  create(dto: CreateRouteDto): Promise<Route>;
  findById(id: string): Promise<Route | null>;
  findAll(): Promise<Route[]>;
  update(id: string, partial: Partial<IRoute>): Promise<Route>;
}
