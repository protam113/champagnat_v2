import { z } from 'zod';

export const UpdateAbouSchema = z.object({
  email: z.string().min(5, 'Email là bắt buộc').max(100),
  phone: z.string().min(8, 'Số điện thoại là bắt buộc'),
  address: z.string().min(8, 'Địa chi là bắt buộc'),
});

export type UpdateAboutDTO = z.infer<typeof UpdateAbouSchema>;

export const UpdateWebsiteSchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(200),
  content: z.string().min(500, 'Nội dung là bắt buộc'),
  description: z.string().max(50000).optional(),
  image_id: z.string().min(1, 'Ảnh bìa là bắt buộc').max(500),
});

export type UpdateWebsiteDTO = z.infer<typeof UpdateWebsiteSchema>;

export const AddVideoSchema = z.object({
  url: z.string().min(1, 'Liên kết là bắt buộc').max(1000),
});

export type AddVideoDTO = z.infer<typeof AddVideoSchema>;

export const AddScheduleSchema = z.object({
  year: z.string().min(1, 'Năm là bắt buộc').max(4, 'Năm không hợp lệ'),
  month: z.string().min(1, 'Tháng là bắt buộc').max(2, 'Tháng không hợp lệ'),
  day: z.string().min(1, 'Ngày là bắt buộc').max(2, 'Ngày không hợp lệ'),
  feast_name: z
    .string()
    .min(1, 'Tên lễ là bắt buộc')
    .max(255, 'Tên lễ quá dài'),
  feast_type: z
    .string()
    .min(1, 'Loại lễ là bắt buộc')
    .max(100, 'Loại lễ không hợp lệ'),
});
export type AddScheduleDTO = z.infer<typeof AddScheduleSchema>;
