import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ROUTE_REPOSITORY } from '../../domain/repositories/route.repository';
import type { IRouteRepository } from '../../domain/repositories/route.repository';
import { Route } from '../../domain/entities/route.entity';

@Injectable()
export class FindRouteUseCase {
  constructor(@Inject(ROUTE_REPOSITORY) private readonly repo: IRouteRepository) {}

  async execute(id: string): Promise<Route> {
    const route = await this.repo.findById(id);
    if (!route) throw new NotFoundException(`Route ${id} not found`);
    return route;
  }
}
