export type CollectionStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface ICollection {
  id: string;
  vehicleId: string;
  routeId: string;
  driverId: string;
  status: CollectionStatus;
  scheduledDate: string;  // ISO date "YYYY-MM-DD"
  startedAt?: Date;
  endedAt?: Date;
  createdAt: Date;
}
