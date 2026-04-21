import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { COLLECTION_REPOSITORY } from '../../domain/repositories/collection.repository';
import type { ICollectionRepository } from '../../domain/repositories/collection.repository';
import { Collection } from '../../domain/entities/collection.entity';

@Injectable()
export class FindCollectionUseCase {
  constructor(@Inject(COLLECTION_REPOSITORY) private readonly repo: ICollectionRepository) {}

  async execute(id: string): Promise<Collection> {
    const collection = await this.repo.findById(id);
    if (!collection) throw new NotFoundException(`Collection ${id} not found`);
    return collection;
  }
}
