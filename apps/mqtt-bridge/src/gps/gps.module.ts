import { Module } from '@nestjs/common';
import { GpsHandler } from './gps.handler';

@Module({
  providers: [GpsHandler],
})
export class GpsModule {}
