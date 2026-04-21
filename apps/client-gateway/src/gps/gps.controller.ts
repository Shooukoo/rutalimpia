import { Controller, Get, Inject, Param, Query } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { GPS_PATTERNS } from '@app/contracts';
import { nats } from '../common/helpers/nats.helper';

@Controller('gps')
export class GpsController {
  constructor(@Inject('NATS_SERVICE') private readonly client: ClientProxy) {}

  @Get('live')
  getLive() {
    return nats(this.client.send(GPS_PATTERNS.GET_LIVE, {}));
  }

  @Get('vehicles/:vehicleId/history')
  getHistory(
    @Param('vehicleId') vehicleId: string,
    @Query('from') from: string,
    @Query('to') to: string,
  ) {
    return nats(this.client.send(GPS_PATTERNS.GET_HISTORY, { vehicleId, from, to }));
  }
}
