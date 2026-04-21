import { Inject, Logger } from '@nestjs/common';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { ClientProxy } from '@nestjs/microservices';
import { Server, Socket } from 'socket.io';
import { GPS_PATTERNS } from '@app/contracts';
import { GpsPingDto } from '@app/domain';
import { firstValueFrom } from 'rxjs';

@WebSocketGateway({ namespace: 'gps', cors: { origin: '*' } })
export class GpsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  private readonly logger = new Logger(GpsGateway.name);

  constructor(@Inject('NATS_SERVICE') private readonly client: ClientProxy) {}

  handleConnection(socket: Socket) {
    const role = socket.handshake.query['role'];
    if (role === 'admin') {
      socket.join('room:admins');
      this.logger.log(`Admin joined: ${socket.id}`);
    }
  }

  handleDisconnect(socket: Socket) {
    this.logger.log(`Client disconnected: ${socket.id}`);
  }

  @SubscribeMessage('gps:ping')
  async handleGpsPing(
    @MessageBody() dto: GpsPingDto,
    @ConnectedSocket() socket: Socket,
  ) {
    try {
      await firstValueFrom(this.client.send(GPS_PATTERNS.PING, dto));
      this.server.to('room:admins').emit('gps:update', {
        vehicleId: dto.vehicleId,
        lat: dto.lat,
        lng: dto.lng,
        timestamp: dto.timestamp,
      });
    } catch (err) {
      this.logger.error(`GPS ping failed for vehicle ${dto.vehicleId}`, err);
      socket.emit('gps:error', { message: 'Ping failed' });
    }
  }
}
