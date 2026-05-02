export interface IWasteStats {
  id: string;
  date: string;            // ISO date "YYYY-MM-DD"
  tonsCollected: number;   // ~90-100 normal, ~200 during festivals
  isHighSeason: boolean;   // fiestas grandes
  notes?: string;
  createdAt: Date;
}
