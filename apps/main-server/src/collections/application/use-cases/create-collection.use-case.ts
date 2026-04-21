import { Inject, Injectable } from '@nestjs/common';
import { CreateCollectionDto } from '@app/domain';
import { COLLECTION_REPOSITORY } from '../../domain/repositories/collection.repository';
import type { ICollectionRepository } from '../../domain/repositories/collection.repository';
import { Collection } from '../../domain/entities/collection.entity';

@Injectable()
export class CreateCollectionUseCase {
  constructor(@Inject(COLLECTION_REPOSITORY) private readonly repo: ICollectionRepository) {}

  execute(dto: CreateCollectionDto): Promise<Collection> {
    return this.repo.create(dto);
  }
}
