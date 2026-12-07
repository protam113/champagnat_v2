import { UserData } from '../auth/data.response';

export interface MediaData {
  id: string;
  url: string;
  type: string;
}

export interface GalleryResponse {
  id: string;
  module: string;
  name: string;
  resource: string;
  resource_id: string;
  status: string;
  type: string;
  url: string;
  created_at: string | Date;
}

export interface VideoResponse {
  id: string;
  created_by: UserData;
  url: string;
  created_at: string | Date;
  updated_at: string | Date;
}
