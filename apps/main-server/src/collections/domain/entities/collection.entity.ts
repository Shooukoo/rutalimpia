import { CollectionStatus, ICollection } from '@app/domain';

export class Collection implements ICollection {
  id: string;
  vehicleId: string;
  routeId: string;
  driverId: string;
  status: CollectionStatus;
  scheduledDate: string;
  startedAt?: Date;
  endedAt?: Date;
  createdAt: Date;

  constructor(data: ICollection) {
    Object.assign(this, data);
  }
}
