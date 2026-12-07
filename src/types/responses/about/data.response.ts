import { UserData } from '../auth/data.response';
import { MediaData } from '../media/data.response';

export interface AboutResponse {
  id: string;
  address: string;
  phone: string;
  email: string;
  created_at: string | Date;
  updated_at: string | Date;
}

export interface BannerResponse {
  id: string;
  media?: MediaData;
  created_by: UserData;
  status: string;
  created_at: string | Date;
  updated_at: string | Date;
}
