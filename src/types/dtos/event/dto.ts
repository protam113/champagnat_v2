import { z } from 'zod';

export const CreateEventSchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(200),
  description: z.string().max(2000).optional(),
  content: z.string().max(50000).optional(),

  image_id: z.string().min(1, 'Ảnh bìa là bắt buộc').max(500),
});

export type CreateEventDTO = z.infer<typeof CreateEventSchema>;

export const UpdateEventSchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(200),
  content: z.string().min(10, 'Nội dung là bắt buộc'),
  description: z.string().max(50000).optional(),
  image_id: z.string().min(1, 'Ảnh bìa là bắt buộc').max(500),
});

export type UpdateEventDTO = z.infer<typeof UpdateEventSchema>;
