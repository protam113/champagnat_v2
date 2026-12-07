import { UserData } from '../auth/data.response';
import { MediaData } from '../media/data.response';

export interface EventResponse {
  id: string;
  title: string;
  description: string;
  slug: string;
  media?: MediaData;
  created_by: UserData;
  type: string;
  status: string;
  created_at: Date | string;
  updated_at: Date | string;
}

export interface EventDetailResponse {
  id: string;
  title: string;
  description: string;
  content: string;
  slug: string;
  media?: MediaData;
  created_by: UserData;
  type: string;
  status: string;
  created_at: Date | string;
  updated_at: Date | string;
}

export interface ScheduleResponse {
  id: string;
  day: string;
  feast_name: string;
  feast_type: string;
  month: string;
  weekday: string;
  year: string;
}
