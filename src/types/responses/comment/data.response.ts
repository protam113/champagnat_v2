import { UserData } from '../auth/data.response';

export interface CommentResponse {
  id: string;
  content: string;
  created_by: UserData | null;
  guest_email?: string;
  parent_id?: string;
  post_id: string;
  guest_name?: string;
  created_at: Date | string;
  updated_at: Date | string;
}
