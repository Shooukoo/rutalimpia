import { CollectionStatus, CreateCollectionDto } from '@app/domain';
import { Collection } from '../entities/collection.entity';

export const COLLECTION_REPOSITORY = 'COLLECTION_REPOSITORY';

export interface ICollectionFilters {
  status?: CollectionStatus;
  driverId?: string;
  vehicleId?: string;
  date?: string;
}

export interface ICollectionRepository {
  create(dto: CreateCollectionDto): Promise<Collection>;
  findById(id: string): Promise<Collection | null>;
  findAll(filters?: ICollectionFilters): Promise<Collection[]>;
  findActive(): Promise<Collection[]>;
  start(id: string): Promise<Collection>;
  end(id: string): Promise<Collection>;
}
