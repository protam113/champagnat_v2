import { UserData } from '../auth/data.response';
import { MediaData } from '../media/data.response';

export enum CategoryType {
  BLOG = 'blog',
  NEWS = 'news',
  DOCUMENT = 'document',
  MISSION = 'mission',
}

export enum CategoryStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export interface CategoryResponse {
  id: string;
  title: string;
  slug: string;
  media?: MediaData;
  created_by: UserData;
  description: string;
  type: CategoryType;
  status: string;
  created_at: Date | string;
  updated_at: Date | string;
}

export interface CategoryData {
  id: string;
  title: string;
  slug: string;
}
