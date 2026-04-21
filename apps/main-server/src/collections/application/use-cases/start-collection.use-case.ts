import { Inject, Injectable } from '@nestjs/common';
import { COLLECTION_REPOSITORY } from '../../domain/repositories/collection.repository';
import type { ICollectionRepository } from '../../domain/repositories/collection.repository';
import { Collection } from '../../domain/entities/collection.entity';

@Injectable()
export class StartCollectionUseCase {
  constructor(@Inject(COLLECTION_REPOSITORY) private readonly repo: ICollectionRepository) {}

  execute(id: string): Promise<Collection> {
    return this.repo.start(id);
  }
}
