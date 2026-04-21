import { Module } from '@nestjs/common';
import { USER_REPOSITORY } from './domain/repositories/user.repository';
import { SupabaseUserRepository } from './infrastructure/persistence/supabase-user.repository';
import { CreateUserUseCase } from './application/use-cases/create-user.use-case';
import { FindUserUseCase } from './application/use-cases/find-user.use-case';
import { FindMeUseCase } from './application/use-cases/find-me.use-case';
import { FindAllUsersUseCase } from './application/use-cases/find-all-users.use-case';
import { UpdateUserUseCase } from './application/use-cases/update-user.use-case';
import { UsersController } from './users.controller';

@Module({
  controllers: [UsersController],
  providers: [
    { provide: USER_REPOSITORY, useClass: SupabaseUserRepository },
    CreateUserUseCase,
    FindUserUseCase,
    FindMeUseCase,
    FindAllUsersUseCase,
    UpdateUserUseCase,
  ],
  exports: [USER_REPOSITORY],
})
export class UsersModule {}
