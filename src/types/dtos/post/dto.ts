import { z } from 'zod';

export const PostTypeValues = ['blog', 'news', 'mission', 'document'] as const;

export const CreatePostSchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(200),
  content: z.string().min(10, 'Nội dung là bắt buộc'),
  description: z.string().max(50000).optional(),
  category_id: z.string().min(1, 'Danh mục là bắt buộc').max(100),
  type: z.enum(PostTypeValues),
  image_id: z.string().min(1, 'Ảnh bìa là bắt buộc').max(500),
});

export type CreatePostDTO = z.infer<typeof CreatePostSchema>;

export const UpdatePostSchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(200),
  content: z.string().min(10, 'Nội dung là bắt buộc'),
  description: z.string().max(50000).optional(),
  category_id: z.string().min(1, 'Danh mục là bắt buộc').max(100),
  image_id: z.string().min(1, 'Ảnh bìa là bắt buộc').max(500),
});

export type UpdatePostDTO = z.infer<typeof UpdatePostSchema>;

export const CreateCommentSchema = z.object({
  content: z.string().min(10, 'Nội dung là bắt buộc'),
  parent_id: z.string().max(100).optional(),
  guest_email: z.string().max(100).optional(),
  guest_name: z.string().max(100).optional(),

  post_id: z.string().min(1, 'Danh mục là bắt buộc').max(100),
});

export type CreateCommentDTO = z.infer<typeof CreateCommentSchema>;
