import { Inject, Injectable } from '@nestjs/common';
import { COLLECTION_REPOSITORY, ICollectionFilters } from '../../domain/repositories/collection.repository';
import type { ICollectionRepository } from '../../domain/repositories/collection.repository';
import { Collection } from '../../domain/entities/collection.entity';

@Injectable()
export class FindAllCollectionsUseCase {
  constructor(@Inject(COLLECTION_REPOSITORY) private readonly repo: ICollectionRepository) {}

  execute(filters?: ICollectionFilters): Promise<Collection[]> {
    return this.repo.findAll(filters);
  }
}
