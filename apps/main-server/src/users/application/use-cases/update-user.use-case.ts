import { Inject, Injectable } from '@nestjs/common';
import { IUser } from '@app/domain';
import { USER_REPOSITORY } from '../../domain/repositories/user.repository';
import type { IUserRepository } from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';

@Injectable()
export class UpdateUserUseCase {
  constructor(@Inject(USER_REPOSITORY) private readonly repo: IUserRepository) {}

  execute(id: string, partial: Partial<IUser>): Promise<User> {
    return this.repo.update(id, partial);
  }
}
