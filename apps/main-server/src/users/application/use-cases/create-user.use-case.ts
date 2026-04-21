import { Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from '@app/domain';
import { USER_REPOSITORY } from '../../domain/repositories/user.repository';
import type { IUserRepository } from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';

@Injectable()
export class CreateUserUseCase {
  constructor(@Inject(USER_REPOSITORY) private readonly repo: IUserRepository) {}

  execute(dto: CreateUserDto): Promise<User> {
    return this.repo.create(dto);
  }
}
