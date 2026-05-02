import { Inject, Injectable } from '@nestjs/common';
import { COLLECTION_REPOSITORY } from '../../domain/repositories/collection.repository';
import type { ICollectionRepository } from '../../domain/repositories/collection.repository';
import { Collection } from '../../domain/entities/collection.entity';

@Injectable()
export class MarkIncompleteCollectionUseCase {
  constructor(
    @Inject(COLLECTION_REPOSITORY) private readonly repo: ICollectionRepository,
  ) {}

  execute(id: string, reason: string): Promise<Collection> {
    return this.repo.markIncomplete(id, reason);
  }
}
