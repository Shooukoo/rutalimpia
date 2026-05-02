export type CampaignType = 'neighborhood_cleanup' | 'large_waste' | 'electronic_waste' | 'other';
export type CampaignStatus = 'planned' | 'active' | 'completed' | 'cancelled';

export interface ICampaign {
  id: string;
  name: string;
  campaignType: CampaignType;
  description?: string;
  startDate: string;   // ISO date "YYYY-MM-DD"
  endDate?: string;     // ISO date "YYYY-MM-DD"
  status: CampaignStatus;
  notes?: string;
  createdAt: Date;
}
