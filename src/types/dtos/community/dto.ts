import { z } from 'zod';

export const CreateCommunitySchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(100),
  founding_date: z
    .string()
    .datetime({ message: 'Ngày thành lập phải là định dạng datetime hợp lệ' })
    .optional(),
  content: z.string().max(20000).optional(),

  image_id: z.string().max(200).optional(),
});

export type CreateCommunityDTO = z.infer<typeof CreateCommunitySchema>;

export const UpdateCommunitySchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(100),
  founding_date: z
    .string()
    .datetime({ message: 'Ngày thành lập phải là định dạng datetime hợp lệ' })
    .optional(),
  content: z.string().max(20000).optional(),

  image_id: z.string().max(200).optional(),
});

export type UpdateCommunityDTO = z.infer<typeof UpdateCommunitySchema>;

export const CreateMemberSchema = z.object({
  name: z.string().min(1, 'Tên là bắt buộc').max(100),
  email: z
    .string()
    .min(1, 'Email là bắt buộc')
    .email({ message: 'Email không hợp lệ' })
    .max(100),
  phone_number: z.string().min(1, 'Số điện thoại là bắt buộc').max(100),
  community_id: z.string().min(1, 'Community ID là bắt buộc').max(100),
  position_id: z.string().min(1, 'Chức vụ là bắt buộc').max(100),
  join_date: z.string().optional().or(z.literal('')),
  dob: z.string().optional().or(z.literal('')),
  first_vows_date: z.string().optional().or(z.literal('')),
  final_vows_date: z.string().optional().or(z.literal('')),
});

export type CreateMemberDTO = z.infer<typeof CreateMemberSchema>;

export const UpdateMemberSchema = z.object({
  name: z.string().min(1, 'Tên là bắt buộc').max(100),
  email: z
    .string()
    .min(1, 'Email là bắt buộc')
    .email({ message: 'Email không hợp lệ' })
    .max(100),
  phone_number: z.string().min(1, 'Số điện thoại là bắt buộc').max(100),
  position_id: z.string().min(1, 'Chức vụ là bắt buộc').max(100),
  join_date: z.string().optional().or(z.literal('')),
  dob: z.string().optional().or(z.literal('')),
  first_vows_date: z.string().optional().or(z.literal('')),
  final_vows_date: z.string().optional().or(z.literal('')),
});

export type UpdateMemberDTO = z.infer<typeof UpdateMemberSchema>;

export const CreatePositionSchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(100),
  description: z.string().max(10000).optional(),
  community_id: z.string().min(1, 'Cộng đồng là bắt buộc').max(100),
});

export type CreatePositionDTO = z.infer<typeof CreatePositionSchema>;

export const UpdatePositionSchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(100),
  description: z.string().max(10000).optional(),
});

export type UpdatePositionDTO = z.infer<typeof UpdatePositionSchema>;
