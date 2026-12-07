import { z } from 'zod';

export const CreateContactSchema = z.object({
  full_name: z.string().min(1, 'Tên là bắt buộc').max(100),
  event_id: z.string().max(50).optional(),
  message: z.string().min(1, 'Lời nhắn là bắt buộc').max(1000),
  phone_number: z.string().min(1, 'Số điẹn thoại là bắt buộc').max(100),
  email: z.string().min(1, 'Email là bắt buộc').max(100),
});

export type CreateContactDTO = z.infer<typeof CreateContactSchema>;

export const approveContactSchema = z.object({
  ids: z
    .array(z.string())
    .min(1, 'Phải chọn ít nhất một người dùng')
    .optional(),
  status: z.string().min(1, 'Hành động là bắt buộc'),
});

export type ApproveContactDto = z.infer<typeof approveContactSchema>;
