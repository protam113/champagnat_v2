import { UserData } from '../auth/data.response';

export interface ObjectData {
  id?: string;
  title?: string;
  slug?: string;
  type?: string;
}

export interface QueueResponse {
  id: string;
  action: string;
  object_id: string;
  object_type: string;
  object_data: ObjectData;
  requester: UserData;
  payload: string;
  reject_reason: string;
  requested_by: string;
  reviewed_at?: string;
  reviewed_by?: string;
  reviewer?: UserData;
  status: string;
  requested_at: Date | string;
  created_at: Date | string;
  updated_at: Date | string;
}
