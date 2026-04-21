import { Body, Controller, Get, Inject, Param, Patch, Post, Query } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { COLLECTIONS_PATTERNS } from '@app/contracts';
import { CreateCollectionDto } from '@app/domain';
import { nats } from '../common/helpers/nats.helper';

@Controller('collections')
export class CollectionsController {
  constructor(@Inject('NATS_SERVICE') private readonly client: ClientProxy) {}

  @Get('active')
  findActive() {
    return nats(this.client.send(COLLECTIONS_PATTERNS.FIND_ACTIVE, {}));
  }

  @Get()
  findAll(
    @Query('status') status?: string,
    @Query('vehicleId') vehicleId?: string,
    @Query('driverId') driverId?: string,
    @Query('date') date?: string,
  ) {
    return nats(this.client.send(COLLECTIONS_PATTERNS.FIND_ALL, { status, vehicleId, driverId, date }));
  }

  @Post()
  create(@Body() dto: CreateCollectionDto) {
    return nats(this.client.send(COLLECTIONS_PATTERNS.CREATE, dto));
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return nats(this.client.send(COLLECTIONS_PATTERNS.FIND_ONE, { id }));
  }

  @Patch(':id/start')
  start(@Param('id') id: string) {
    return nats(this.client.send(COLLECTIONS_PATTERNS.START, { id }));
  }

  @Patch(':id/end')
  end(@Param('id') id: string) {
    return nats(this.client.send(COLLECTIONS_PATTERNS.END, { id }));
  }
}
