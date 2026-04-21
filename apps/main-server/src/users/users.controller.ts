import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { USERS_PATTERNS } from '@app/contracts';
import { CreateUserDto, IUser } from '@app/domain';
import { CreateUserUseCase } from './application/use-cases/create-user.use-case';
import { FindUserUseCase } from './application/use-cases/find-user.use-case';
import { FindMeUseCase } from './application/use-cases/find-me.use-case';
import { FindAllUsersUseCase } from './application/use-cases/find-all-users.use-case';
import { UpdateUserUseCase } from './application/use-cases/update-user.use-case';

@Controller()
export class UsersController {
  constructor(
    private readonly createUser: CreateUserUseCase,
    private readonly findUser: FindUserUseCase,
    private readonly findMe: FindMeUseCase,
    private readonly findAllUsers: FindAllUsersUseCase,
    private readonly updateUser: UpdateUserUseCase,
  ) {}

  @MessagePattern(USERS_PATTERNS.CREATE)
  create(@Payload() dto: CreateUserDto) {
    return this.createUser.execute(dto);
  }

  @MessagePattern(USERS_PATTERNS.FIND_ONE)
  findOne(@Payload() payload: { id: string }) {
    return this.findUser.execute(payload.id);
  }

  @MessagePattern(USERS_PATTERNS.FIND_ME)
  me(@Payload() payload: { firebaseUid: string }) {
    return this.findMe.execute(payload.firebaseUid);
  }

  @MessagePattern(USERS_PATTERNS.FIND_ALL)
  findAll() {
    return this.findAllUsers.execute();
  }

  @MessagePattern(USERS_PATTERNS.UPDATE)
  update(@Payload() payload: { id: string; data: Partial<IUser> }) {
    return this.updateUser.execute(payload.id, payload.data);
  }
}
