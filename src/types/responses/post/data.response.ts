import { UserData } from '../auth/data.response';
import { CategoryData } from '../category/data.response';
import { MediaData } from '../media/data.response';

export enum PostStatus {
  SHOW = 'show',
  HIDE = 'hide',
  DRAFE = 'draf',
}

export interface PostResponse {
  id: string;
  title: string;
  content: string;
  slug: string;
  media?: MediaData;
  created_by: UserData;
  type: string;
  status: string;
  category: CategoryData;
  created_at: Date | string;
  updated_at: Date | string;
}

export interface PostDetailResponse {
  id: string;
  title: string;
  content: string;
  description: string;
  slug: string;
  media?: MediaData;
  // users: UserAction[];
  type: string;
  status: string;
  category: CategoryData;
  created_by: UserData;
  created_at: Date | string;
  updated_at: Date | string;
}
