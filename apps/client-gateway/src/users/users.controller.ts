import { Body, Controller, Get, Inject, Param, Patch, Post, Req } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { USERS_PATTERNS } from '@app/contracts';
import { CreateUserDto, IUser } from '@app/domain';
import { nats } from '../common/helpers/nats.helper';

@Controller('users')
export class UsersController {
  constructor(@Inject('NATS_SERVICE') private readonly client: ClientProxy) {}

  @Get('me')
  me(@Req() req: { user: { uid: string } }) {
    return nats(this.client.send(USERS_PATTERNS.FIND_ME, { firebaseUid: req.user.uid }));
  }

  @Post()
  create(@Body() dto: CreateUserDto) {
    return nats(this.client.send(USERS_PATTERNS.CREATE, dto));
  }

  @Get()
  findAll() {
    return nats(this.client.send(USERS_PATTERNS.FIND_ALL, {}));
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return nats(this.client.send(USERS_PATTERNS.FIND_ONE, { id }));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: Partial<IUser>) {
    return nats(this.client.send(USERS_PATTERNS.UPDATE, { id, data }));
  }
}
