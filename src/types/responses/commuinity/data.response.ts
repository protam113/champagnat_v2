import { UserData } from '../auth/data.response';
import { MediaData } from '../media/data.response';

export interface CommunityResponse {
  id: string;
  title: string;
  content: string;
  slug: string;
  media?: MediaData;
  created_by: UserData;
  status: string;
  founding_date: Date | string;
  created_at: Date | string;
  updated_at: Date | string;
}

export interface CommunityPositionResponse {
  id: string;
  community_id: string;
  title: string;
  description: string;
  created_at: Date | string;
  updated_at: Date | string;
}

export interface PositionData {
  id: string;
  title: string;
  description: string;
}

export interface CommunityMemberResponse {
  id: string;
  community_id: string;
  position_id: string;
  position: PositionData;
  email: string;
  name: string;
  phone_number: string;
  status: string;
  user_id?: string;
  dob: Date | string;
  first_vows_date: Date | string;
  final_vows_date: Date | string;
  join_date: Date | string;
  created_at: Date | string;
  updated_at: Date | string;
}
