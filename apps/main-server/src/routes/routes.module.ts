import { Module } from '@nestjs/common';
import { ROUTE_REPOSITORY } from './domain/repositories/route.repository';
import { SupabaseRouteRepository } from './infrastructure/persistence/supabase-route.repository';

@Module({
  providers: [{ provide: ROUTE_REPOSITORY, useClass: SupabaseRouteRepository }],
  exports: [ROUTE_REPOSITORY],
})
export class RoutesModule {}
