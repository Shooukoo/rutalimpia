import { CollectionPriority, CollectionStatus, CreateCollectionDto } from '@app/domain';
import { Collection } from '../entities/collection.entity';

export const COLLECTION_REPOSITORY = 'COLLECTION_REPOSITORY';

export interface ICollectionFilters {
  status?: CollectionStatus;
  priority?: CollectionPriority;
  driverId?: string;
  vehicleId?: string;
  shiftId?: string;
  date?: string;
}

export interface ICollectionRepository {
  create(dto: CreateCollectionDto): Promise<Collection>;
  findById(id: string): Promise<Collection | null>;
  findAll(filters?: ICollectionFilters): Promise<Collection[]>;
  findActive(): Promise<Collection[]>;
  start(id: string): Promise<Collection>;
  end(id: string): Promise<Collection>;
  markIncomplete(id: string, reason: string): Promise<Collection>;
}
