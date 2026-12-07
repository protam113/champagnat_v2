import { zodIsNotEmptyString } from '@/src/utils/helpers/empty.validator';
import { z } from 'zod';

export const loginFormSchema = z.object({
  username: zodIsNotEmptyString('Tên người dùng không được để trống.'),

  password: zodIsNotEmptyString('Mật khẩu không được để trống.').refine(
    (val) => val.length >= 8,
    {
      message: 'Mật khẩu phải có ít nhất 8 ký tự.',
    }
  ),
});

export const CreateManagerFormSchema = z
  .object({
    username: z
      .string()
      .superRefine((val, ctx) => {
        if (!val || val.trim().length === 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Tên đăng nhập không được để trống',
          });
          return;
        }
        if (/\s/.test(val)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Tên đăng nhập không được chứa khoảng trắng',
          });
          return;
        }
        if (val.length < 3) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Tên đăng nhập phải có ít nhất 3 ký tự',
          });
          return;
        }
        if (!/^[a-zA-Z0-9_.-]+$/.test(val)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message:
              'Tên đăng nhập chỉ được chứa chữ cái không dấu, số, dấu gạch dưới (_), gạch ngang (-) hoặc dấu chấm (.)',
          });
          return;
        }
      }),
    email: z
      .string()
      .trim()
      .min(1, 'Email không được để trống')
      .email('Email không đúng định dạng'),
    first_name: zodIsNotEmptyString('Tên không được để trống'),
    last_name: zodIsNotEmptyString('Họ và tên đệm không được để trống'),
    password: zodIsNotEmptyString('Mật khẩu không được để trống').refine(
      (val) => val.length >= 8,
      {
        message: 'Mật khẩu phải có ít nhất 8 ký tự.',
      }
    ),
    confirmPassword: zodIsNotEmptyString('Xác nhận mật khẩu không được để trống'),
    phone_number: z
      .string()
      .max(15, 'Số điện thoại tối đa 15 chữ số')
      .refine((val) => !val || /^\d+$/.test(val), {
        message: 'Số điện thoại chỉ được chứa các chữ số',
      })
      .optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Mật khẩu không khớp',
    path: ['confirmPassword'],
  });

export type CreateManagerDto = z.infer<typeof CreateManagerFormSchema>;

export const activeUserSchema = z.object({
  user_ids: z
    .array(z.string())
    .min(1, 'Phải chọn ít nhất một người dùng')
    .optional(),
});

export type ActiveUserDto = z.infer<typeof activeUserSchema>;

export const UpdateAvatarSchema = z.object({
  avatar_id: zodIsNotEmptyString('Ảnh đại diện không thể để trống '),
});

export type UpdateAvatarDTO = z.infer<typeof UpdateAvatarSchema>;

export const UpdateProfileSchema = z.object({
  first_name: zodIsNotEmptyString('Tên không thể để trống '),
  last_name: zodIsNotEmptyString('Họ và tên đệm không thể để trống '),
  phone_number: zodIsNotEmptyString('Số điện thoại không thể để trống '),
});

export type UpdateProfileDTO = z.infer<typeof UpdateProfileSchema>;

// PASSWORD

export const ChangePasswordFormSchema = z
  .object({
    newPassword: zodIsNotEmptyString('Password cannot be blank').refine(
      (val) => val.length >= 8,
      {
        message: 'Mật khẩu phải có ít nhất 8 ký tự.',
      }
    ),
    confirmPassword: zodIsNotEmptyString('Confirm password cannot be blank'),
    currentPassword: zodIsNotEmptyString('Password cannot be blank').refine(
      (val) => val.length >= 8,
      {
        message: 'Mật khẩu phải có ít nhất 8 ký tự.',
      }
    ),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Mật khẩu không khớp',
    path: ['confirmPassword'],
  });

export type ChangePasswordDTO = z.infer<typeof ChangePasswordFormSchema>;

export const ForgotSchema = z.object({
  email: zodIsNotEmptyString('Email cannot be blank'),
});

export type ForgotPasswordDTO = z.infer<typeof ForgotSchema>;

export const ResetPasswordSchema = z
  .object({
    new_password: zodIsNotEmptyString('Password cannot be blank').refine(
      (val) => val.length >= 8,
      {
        message: 'Mật khẩu phải có ít nhất 8 ký tự.',
      }
    ),
    confirmPassword: zodIsNotEmptyString('Confirm password cannot be blank'),
    token: zodIsNotEmptyString('Token cannot be blank'),
  })
  .refine((data) => data.new_password === data.confirmPassword, {
    message: 'Mật khẩu không khớp',
    path: ['confirmPassword'],
  });

export type ResetPasswordDTO = z.infer<typeof ResetPasswordSchema>;
