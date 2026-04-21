import { Body, Controller, Get, Inject, Param, Patch, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { VEHICLES_PATTERNS } from '@app/contracts';
import { CreateVehicleDto, IVehicle, VehicleStatus } from '@app/domain';
import { nats } from '../common/helpers/nats.helper';

@Controller('vehicles')
export class VehiclesController {
  constructor(@Inject('NATS_SERVICE') private readonly client: ClientProxy) {}

  @Get()
  findAll() {
    return nats(this.client.send(VEHICLES_PATTERNS.FIND_ALL, {}));
  }

  @Post()
  create(@Body() dto: CreateVehicleDto) {
    return nats(this.client.send(VEHICLES_PATTERNS.CREATE, dto));
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return nats(this.client.send(VEHICLES_PATTERNS.FIND_ONE, { id }));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: Partial<IVehicle>) {
    return nats(this.client.send(VEHICLES_PATTERNS.UPDATE, { id, data }));
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() body: { status: VehicleStatus }) {
    return nats(this.client.send(VEHICLES_PATTERNS.UPDATE_STATUS, { id, status: body.status }));
  }
}
