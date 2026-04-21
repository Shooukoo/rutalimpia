import { Body, Controller, Get, Inject, Param, Patch, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ROUTES_PATTERNS } from '@app/contracts';
import { CreateRouteDto, IRoute } from '@app/domain';
import { nats } from '../common/helpers/nats.helper';

@Controller('routes')
export class RoutesController {
  constructor(@Inject('NATS_SERVICE') private readonly client: ClientProxy) {}

  @Get()
  findAll() {
    return nats(this.client.send(ROUTES_PATTERNS.FIND_ALL, {}));
  }

  @Post()
  create(@Body() dto: CreateRouteDto) {
    return nats(this.client.send(ROUTES_PATTERNS.CREATE, dto));
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return nats(this.client.send(ROUTES_PATTERNS.FIND_ONE, { id }));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: Partial<IRoute>) {
    return nats(this.client.send(ROUTES_PATTERNS.UPDATE, { id, data }));
  }
}
