import { Module } from '@nestjs/common';
import { SCHEDULE_REPOSITORY } from './domain/repositories/schedule.repository';
import { SupabaseScheduleRepository } from './infrastructure/persistence/supabase-schedule.repository';

@Module({
  providers: [{ provide: SCHEDULE_REPOSITORY, useClass: SupabaseScheduleRepository }],
  exports: [SCHEDULE_REPOSITORY],
})
export class SchedulesModule {}
