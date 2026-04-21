import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { USER_REPOSITORY } from '../../domain/repositories/user.repository';
import type { IUserRepository } from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';

@Injectable()
export class FindMeUseCase {
  constructor(@Inject(USER_REPOSITORY) private readonly repo: IUserRepository) {}

  async execute(firebaseUid: string): Promise<User> {
    const user = await this.repo.findByFirebaseUid(firebaseUid);
    if (!user) throw new NotFoundException(`User with uid ${firebaseUid} not found`);
    return user;
  }
}
