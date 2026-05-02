import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { COLLECTIONS_PATTERNS } from '@app/contracts';
import { CreateCollectionDto } from '@app/domain';
import type { ICollectionFilters } from './domain/repositories/collection.repository';
import { CreateCollectionUseCase } from './application/use-cases/create-collection.use-case';
import { FindCollectionUseCase } from './application/use-cases/find-collection.use-case';
import { FindAllCollectionsUseCase } from './application/use-cases/find-all-collections.use-case';
import { FindActiveCollectionsUseCase } from './application/use-cases/find-active-collections.use-case';
import { StartCollectionUseCase } from './application/use-cases/start-collection.use-case';
import { EndCollectionUseCase } from './application/use-cases/end-collection.use-case';
import { MarkIncompleteCollectionUseCase } from './application/use-cases/mark-incomplete-collection.use-case';

@Controller()
export class CollectionsController {
  constructor(
    private readonly createCollection: CreateCollectionUseCase,
    private readonly findCollection: FindCollectionUseCase,
    private readonly findAllCollections: FindAllCollectionsUseCase,
    private readonly findActiveCollections: FindActiveCollectionsUseCase,
    private readonly startCollection: StartCollectionUseCase,
    private readonly endCollection: EndCollectionUseCase,
    private readonly markIncompleteCollection: MarkIncompleteCollectionUseCase,
  ) {}

  @MessagePattern(COLLECTIONS_PATTERNS.CREATE)
  create(@Payload() dto: CreateCollectionDto) {
    return this.createCollection.execute(dto);
  }

  @MessagePattern(COLLECTIONS_PATTERNS.FIND_ONE)
  findOne(@Payload() payload: { id: string }) {
    return this.findCollection.execute(payload.id);
  }

  @MessagePattern(COLLECTIONS_PATTERNS.FIND_ALL)
  findAll(@Payload() filters?: ICollectionFilters) {
    return this.findAllCollections.execute(filters);
  }

  @MessagePattern(COLLECTIONS_PATTERNS.FIND_ACTIVE)
  findActive() {
    return this.findActiveCollections.execute();
  }

  @MessagePattern(COLLECTIONS_PATTERNS.START)
  start(@Payload() payload: { id: string }) {
    return this.startCollection.execute(payload.id);
  }

  @MessagePattern(COLLECTIONS_PATTERNS.END)
  end(@Payload() payload: { id: string }) {
    return this.endCollection.execute(payload.id);
  }

  @MessagePattern(COLLECTIONS_PATTERNS.MARK_INCOMPLETE)
  markIncomplete(@Payload() payload: { id: string; reason: string }) {
    return this.markIncompleteCollection.execute(payload.id, payload.reason);
  }
}
