import { Module } from '@nestjs/common';
import { COLLECTION_REPOSITORY } from './domain/repositories/collection.repository';
import { SupabaseCollectionRepository } from './infrastructure/persistence/supabase-collection.repository';
import { CreateCollectionUseCase } from './application/use-cases/create-collection.use-case';
import { FindCollectionUseCase } from './application/use-cases/find-collection.use-case';
import { FindAllCollectionsUseCase } from './application/use-cases/find-all-collections.use-case';
import { FindActiveCollectionsUseCase } from './application/use-cases/find-active-collections.use-case';
import { StartCollectionUseCase } from './application/use-cases/start-collection.use-case';
import { EndCollectionUseCase } from './application/use-cases/end-collection.use-case';
import { MarkIncompleteCollectionUseCase } from './application/use-cases/mark-incomplete-collection.use-case';
import { CollectionsController } from './collections.controller';

@Module({
  controllers: [CollectionsController],
  providers: [
    { provide: COLLECTION_REPOSITORY, useClass: SupabaseCollectionRepository },
    CreateCollectionUseCase,
    FindCollectionUseCase,
    FindAllCollectionsUseCase,
    FindActiveCollectionsUseCase,
    StartCollectionUseCase,
    EndCollectionUseCase,
    MarkIncompleteCollectionUseCase,
  ],
  exports: [COLLECTION_REPOSITORY],
})
export class CollectionsModule {}
