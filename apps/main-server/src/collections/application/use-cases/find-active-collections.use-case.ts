import { Inject, Injectable } from '@nestjs/common';
import { COLLECTION_REPOSITORY } from '../../domain/repositories/collection.repository';
import type { ICollectionRepository } from '../../domain/repositories/collection.repository';
import { Collection } from '../../domain/entities/collection.entity';

@Injectable()
export class FindActiveCollectionsUseCase {
  constructor(@Inject(COLLECTION_REPOSITORY) private readonly repo: ICollectionRepository) {}

  execute(): Promise<Collection[]> {
    return this.repo.findActive();
  }
}
