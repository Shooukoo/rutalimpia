import { CollectionStatus, CollectionPriority, ICollection } from '@app/domain';

export class Collection implements ICollection {
  id: string;
  vehicleId: string;
  routeId: string;
  driverId: string;
  shiftId: string;
  status: CollectionStatus;
  priority: CollectionPriority;
  scheduledDate: string;
  startedAt?: Date;
  endedAt?: Date;
  incompleteReason?: string;
  notes?: string;
  createdAt: Date;

  constructor(data: ICollection) {
    Object.assign(this, data);
  }
}
