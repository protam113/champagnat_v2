import { z } from 'zod';

const PostTypeValues = ['blog', 'news', 'mission', 'document'] as const;

export const CreateCategorySchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(100),
  description: z.string().max(5000).optional(),
  type: z
    .string()
    .transform((val) => val.toLowerCase())
    .pipe(z.enum(PostTypeValues)),
  image_id: z.string().max(500).optional(),
});

export type CreateCategoryDTO = z.output<typeof CreateCategorySchema>;

export const UpdateCategorySchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(100),
  status: z.string().max(10).optional(),
  description: z.string().max(5000).optional(),
  image_id: z.string().min(1, 'Ảnh bìa là bắt buộc').max(500),
});

export type UpdateCategoryDTO = z.infer<typeof UpdateCategorySchema>;
