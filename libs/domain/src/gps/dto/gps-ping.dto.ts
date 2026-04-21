export class GpsPingDto {
  vehicleId: string;
  collectionId?: string;
  lat: number;
  lng: number;
  accuracy?: number;
  timestamp: string;  // ISO 8601
}
