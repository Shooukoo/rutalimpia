import { Inject, Injectable } from '@nestjs/common';
import { ROUTE_REPOSITORY } from '../../domain/repositories/route.repository';
import type { IRouteRepository } from '../../domain/repositories/route.repository';
import { Route } from '../../domain/entities/route.entity';

@Injectable()
export class FindAllRoutesUseCase {
  constructor(@Inject(ROUTE_REPOSITORY) private readonly repo: IRouteRepository) {}

  execute(): Promise<Route[]> {
    return this.repo.findAll();
  }
}
