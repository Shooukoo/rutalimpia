import { Module } from '@nestjs/common';
import { ROUTE_REPOSITORY } from './domain/repositories/route.repository';
import { SupabaseRouteRepository } from './infrastructure/persistence/supabase-route.repository';
import { CreateRouteUseCase } from './application/use-cases/create-route.use-case';
import { FindRouteUseCase } from './application/use-cases/find-route.use-case';
import { FindAllRoutesUseCase } from './application/use-cases/find-all-routes.use-case';
import { UpdateRouteUseCase } from './application/use-cases/update-route.use-case';
import { RoutesController } from './routes.controller';

@Module({
  controllers: [RoutesController],
  providers: [
    { provide: ROUTE_REPOSITORY, useClass: SupabaseRouteRepository },
    CreateRouteUseCase,
    FindRouteUseCase,
    FindAllRoutesUseCase,
    UpdateRouteUseCase,
  ],
  exports: [ROUTE_REPOSITORY],
})
export class RoutesModule {}
