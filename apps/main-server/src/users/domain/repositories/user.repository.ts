import { CreateUserDto, IUser } from '@app/domain';
import { User } from '../entities/user.entity';

export const USER_REPOSITORY = 'USER_REPOSITORY';

export interface IUserRepository {
  create(dto: CreateUserDto): Promise<User>;
  findById(id: string): Promise<User | null>;
  findByFirebaseUid(uid: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  update(id: string, partial: Partial<IUser>): Promise<User>;
}
