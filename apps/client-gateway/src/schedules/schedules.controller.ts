import { Body, Controller, Get, Inject, Param, Patch, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { SCHEDULES_PATTERNS } from '@app/contracts';
import { CreateScheduleDto, ISchedule } from '@app/domain';
import { nats } from '../common/helpers/nats.helper';

@Controller('schedules')
export class SchedulesController {
  constructor(@Inject('NATS_SERVICE') private readonly client: ClientProxy) {}

  @Get('today')
  findToday() {
    return nats(this.client.send(SCHEDULES_PATTERNS.FIND_TODAY, {}));
  }

  @Get()
  findAll() {
    return nats(this.client.send(SCHEDULES_PATTERNS.FIND_ALL, {}));
  }

  @Post()
  create(@Body() dto: CreateScheduleDto) {
    return nats(this.client.send(SCHEDULES_PATTERNS.CREATE, dto));
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return nats(this.client.send(SCHEDULES_PATTERNS.FIND_ONE, { id }));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: Partial<ISchedule>) {
    return nats(this.client.send(SCHEDULES_PATTERNS.UPDATE, { id, data }));
  }
}
