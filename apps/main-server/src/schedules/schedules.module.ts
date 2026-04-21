import { Module } from '@nestjs/common';
import { SCHEDULE_REPOSITORY } from './domain/repositories/schedule.repository';
import { SupabaseScheduleRepository } from './infrastructure/persistence/supabase-schedule.repository';
import { CreateScheduleUseCase } from './application/use-cases/create-schedule.use-case';
import { FindScheduleUseCase } from './application/use-cases/find-schedule.use-case';
import { FindAllSchedulesUseCase } from './application/use-cases/find-all-schedules.use-case';
import { FindTodaySchedulesUseCase } from './application/use-cases/find-today-schedules.use-case';
import { UpdateScheduleUseCase } from './application/use-cases/update-schedule.use-case';
import { SchedulesController } from './schedules.controller';

@Module({
  controllers: [SchedulesController],
  providers: [
    { provide: SCHEDULE_REPOSITORY, useClass: SupabaseScheduleRepository },
    CreateScheduleUseCase,
    FindScheduleUseCase,
    FindAllSchedulesUseCase,
    FindTodaySchedulesUseCase,
    UpdateScheduleUseCase,
  ],
  exports: [SCHEDULE_REPOSITORY],
})
export class SchedulesModule {}
