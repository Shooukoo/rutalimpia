export type CollectionStatus = 'pending' | 'in_progress' | 'completed' | 'incomplete' | 'cancelled';
export type CollectionPriority = 'normal' | 'high';

export interface ICollection {
  id: string;
  vehicleId: string;
  routeId: string;
  driverId: string;
  shiftId: string;
  status: CollectionStatus;
  priority: CollectionPriority;
  scheduledDate: string;  // ISO date "YYYY-MM-DD"
  startedAt?: Date;
  endedAt?: Date;
  incompleteReason?: string;
  notes?: string;
  createdAt: Date;
}
