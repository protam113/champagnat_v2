import { MediaData } from '../media/data.response';

export interface WebsiteResponse {
  id: string;
  title: string;
  content: string;
  description: string;
  slug: string;
  media?: MediaData;
  type: string;
  status: string;
  created_at: Date | string;
  updated_at: Date | string;
}
