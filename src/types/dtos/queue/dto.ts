import { z } from 'zod';

export const QueueSchema = z
  .object({
    action: z.string().min(1, 'Hành động là bắt buộc'),
    reject_reason: z.string().optional(),
  })
  .refine(
    (data) => {
      // Nếu action là 'reject', reject_reason phải có
      if (data.action === 'reject') {
        return data.reject_reason && data.reject_reason.trim().length > 0;
      }
      return true;
    },
    {
      message: 'Lý do từ chối là bắt buộc',
      path: ['reject_reason'],
    }
  );

export type QueueDTO = z.infer<typeof QueueSchema>;
