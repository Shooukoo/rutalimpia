import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ROUTES_PATTERNS } from '@app/contracts';
import { CreateRouteDto, IRoute } from '@app/domain';
import { CreateRouteUseCase } from './application/use-cases/create-route.use-case';
import { FindRouteUseCase } from './application/use-cases/find-route.use-case';
import { FindAllRoutesUseCase } from './application/use-cases/find-all-routes.use-case';
import { UpdateRouteUseCase } from './application/use-cases/update-route.use-case';

@Controller()
export class RoutesController {
  constructor(
    private readonly createRoute: CreateRouteUseCase,
    private readonly findRoute: FindRouteUseCase,
    private readonly findAllRoutes: FindAllRoutesUseCase,
    private readonly updateRoute: UpdateRouteUseCase,
  ) {}

  @MessagePattern(ROUTES_PATTERNS.CREATE)
  create(@Payload() dto: CreateRouteDto) {
    return this.createRoute.execute(dto);
  }

  @MessagePattern(ROUTES_PATTERNS.FIND_ONE)
  findOne(@Payload() payload: { id: string }) {
    return this.findRoute.execute(payload.id);
  }

  @MessagePattern(ROUTES_PATTERNS.FIND_ALL)
  findAll() {
    return this.findAllRoutes.execute();
  }

  @MessagePattern(ROUTES_PATTERNS.UPDATE)
  update(@Payload() payload: { id: string; data: Partial<IRoute> }) {
    return this.updateRoute.execute(payload.id, payload.data);
  }
}
