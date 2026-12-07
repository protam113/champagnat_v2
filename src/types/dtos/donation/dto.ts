import { z } from 'zod';

export const CreateDonationSchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(200),
  content: z.string().min(10, 'Nội dung là bắt buộc'),
  description: z.string().max(100000).optional(),
  image_id: z.string().min(1, 'Ảnh bìa là bắt buộc').max(100),
});

export type CreateDonationDTO = z.infer<typeof CreateDonationSchema>;

export const UpdateDonationSchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(200),
  content: z.string().min(10, 'Nội dung là bắt buộc'),
  description: z.string().max(50000).optional(),
  image_id: z.string().min(1, 'Ảnh bìa là bắt buộc').max(500),
});

export type UpdateDonationDTO = z.infer<typeof UpdateDonationSchema>;
