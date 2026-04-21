import { Inject, Injectable } from '@nestjs/common';
import { CreateRouteDto } from '@app/domain';
import { ROUTE_REPOSITORY } from '../../domain/repositories/route.repository';
import type { IRouteRepository } from '../../domain/repositories/route.repository';
import { Route } from '../../domain/entities/route.entity';

@Injectable()
export class CreateRouteUseCase {
  constructor(@Inject(ROUTE_REPOSITORY) private readonly repo: IRouteRepository) {}

  execute(dto: CreateRouteDto): Promise<Route> {
    return this.repo.create(dto);
  }
}
