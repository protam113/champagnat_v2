import { UserData } from '../auth/data.response';
import { MediaData } from '../media/data.response';

export interface DonationResponse {
  id: string;
  title: string;
  content: string;
  slug: string;
  media?: MediaData;
  created_by: UserData;
  type: string;
  status: string;
  created_at: Date | string;
  updated_at: Date | string;
}

export interface DonationDetailResponse {
  id: string;
  title: string;
  content: string;
  description: string;
  slug: string;
  media?: MediaData;
  created_by: UserData;
  type: string;
  status: string;
  created_at: Date | string;
  updated_at: Date | string;
}
