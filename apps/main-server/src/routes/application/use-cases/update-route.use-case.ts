import { Inject, Injectable } from '@nestjs/common';
import { IRoute } from '@app/domain';
import { ROUTE_REPOSITORY } from '../../domain/repositories/route.repository';
import type { IRouteRepository } from '../../domain/repositories/route.repository';
import { Route } from '../../domain/entities/route.entity';

@Injectable()
export class UpdateRouteUseCase {
  constructor(@Inject(ROUTE_REPOSITORY) private readonly repo: IRouteRepository) {}

  execute(id: string, partial: Partial<IRoute>): Promise<Route> {
    return this.repo.update(id, partial);
  }
}
