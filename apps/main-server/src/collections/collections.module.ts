import { Module } from '@nestjs/common';
import { COLLECTION_REPOSITORY } from './domain/repositories/collection.repository';
import { SupabaseCollectionRepository } from './infrastructure/persistence/supabase-collection.repository';

@Module({
  providers: [{ provide: COLLECTION_REPOSITORY, useClass: SupabaseCollectionRepository }],
  exports: [COLLECTION_REPOSITORY],
})
export class CollectionsModule {}
