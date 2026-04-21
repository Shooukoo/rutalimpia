import { Module } from '@nestjs/common';
import { USER_REPOSITORY } from './domain/repositories/user.repository';
import { SupabaseUserRepository } from './infrastructure/persistence/supabase-user.repository';

@Module({
  providers: [{ provide: USER_REPOSITORY, useClass: SupabaseUserRepository }],
  exports: [USER_REPOSITORY],
})
export class UsersModule {}
