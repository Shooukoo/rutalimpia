import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { CreateUserDto, IUser } from '@app/domain';
import { IUserRepository } from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';

@Injectable()
export class SupabaseUserRepository implements IUserRepository {
  constructor(@Inject('SUPABASE_CLIENT') private readonly supabase: SupabaseClient) {}

  async create(dto: CreateUserDto): Promise<User> {
    const { data, error } = await this.supabase
      .from('users')
      .insert({ firebase_uid: dto.firebaseUid, name: dto.name, role: dto.role, phone: dto.phone })
      .select()
      .single();
    this.handleError(error);
    return new User(this.toEntity(data));
  }

  async findById(id: string): Promise<User | null> {
    const { data, error } = await this.supabase.from('users').select().eq('id', id).maybeSingle();
    this.handleError(error);
    return data ? new User(this.toEntity(data)) : null;
  }

  async findByFirebaseUid(uid: string): Promise<User | null> {
    const { data, error } = await this.supabase.from('users').select().eq('firebase_uid', uid).maybeSingle();
    this.handleError(error);
    return data ? new User(this.toEntity(data)) : null;
  }

  async findAll(): Promise<User[]> {
    const { data, error } = await this.supabase.from('users').select().order('created_at', { ascending: false });
    this.handleError(error);
    return (data ?? []).map((r) => new User(this.toEntity(r)));
  }

  async update(id: string, partial: Partial<IUser>): Promise<User> {
    const patch: Record<string, unknown> = {};
    if (partial.name)  patch.name = partial.name;
    if (partial.role)  patch.role = partial.role;
    if (partial.phone !== undefined) patch.phone = partial.phone;
    const { data, error } = await this.supabase.from('users').update(patch).eq('id', id).select().single();
    this.handleError(error);
    return new User(this.toEntity(data));
  }

  private toEntity(row: Record<string, unknown>): IUser {
    return {
      id: row.id as string,
      firebaseUid: row.firebase_uid as string,
      name: row.name as string,
      role: row.role as 'admin' | 'driver',
      phone: row.phone as string | undefined,
      createdAt: new Date(row.created_at as string),
    };
  }

  private handleError(error: { message: string } | null): void {
    if (error) throw new InternalServerErrorException(error.message);
  }
}
