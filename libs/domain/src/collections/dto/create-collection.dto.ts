import { CollectionPriority } from '../interfaces/collection.interface';

export class CreateCollectionDto {
  vehicleId: string;
  routeId: string;
  driverId: string;
  shiftId: string;
  scheduledDate: string;
  priority?: CollectionPriority;
  notes?: string;
}
