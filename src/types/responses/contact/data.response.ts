export interface ContactResponse {
  id: string;
  email: string;
  event_id: string;
  full_name?: string;
  message: string;
  phone_number: string;
  status: string;
  created_at: Date | string;
  updated_at: Date | string;
}
