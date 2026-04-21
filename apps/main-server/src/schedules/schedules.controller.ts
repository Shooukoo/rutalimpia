import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { SCHEDULES_PATTERNS } from '@app/contracts';
import { CreateScheduleDto, ISchedule } from '@app/domain';
import { CreateScheduleUseCase } from './application/use-cases/create-schedule.use-case';
import { FindScheduleUseCase } from './application/use-cases/find-schedule.use-case';
import { FindAllSchedulesUseCase } from './application/use-cases/find-all-schedules.use-case';
import { FindTodaySchedulesUseCase } from './application/use-cases/find-today-schedules.use-case';
import { UpdateScheduleUseCase } from './application/use-cases/update-schedule.use-case';

@Controller()
export class SchedulesController {
  constructor(
    private readonly createSchedule: CreateScheduleUseCase,
    private readonly findSchedule: FindScheduleUseCase,
    private readonly findAllSchedules: FindAllSchedulesUseCase,
    private readonly findTodaySchedules: FindTodaySchedulesUseCase,
    private readonly updateSchedule: UpdateScheduleUseCase,
  ) {}

  @MessagePattern(SCHEDULES_PATTERNS.CREATE)
  create(@Payload() dto: CreateScheduleDto) {
    return this.createSchedule.execute(dto);
  }

  @MessagePattern(SCHEDULES_PATTERNS.FIND_ONE)
  findOne(@Payload() payload: { id: string }) {
    return this.findSchedule.execute(payload.id);
  }

  @MessagePattern(SCHEDULES_PATTERNS.FIND_ALL)
  findAll() {
    return this.findAllSchedules.execute();
  }

  @MessagePattern(SCHEDULES_PATTERNS.FIND_TODAY)
  findToday() {
    return this.findTodaySchedules.execute();
  }

  @MessagePattern(SCHEDULES_PATTERNS.UPDATE)
  update(@Payload() payload: { id: string; data: Partial<ISchedule> }) {
    return this.updateSchedule.execute(payload.id, payload.data);
  }
}
