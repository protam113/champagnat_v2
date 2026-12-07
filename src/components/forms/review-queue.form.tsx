'use client';

import { QueueDTO, QueueSchema } from '@/src/types/dtos/queue/dto';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Textarea,
} from '../ui';

interface ReviewQueueDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  action: 'approve' | 'reject';
  queueId: string;
  onConfirm: (data: QueueDTO) => void;
}

export const ReviewQueueDialog: React.FC<ReviewQueueDialogProps> = ({
  open,
  onOpenChange,
  action,
  queueId,
  onConfirm,
}) => {
  const form = useForm<QueueDTO>({
    resolver: zodResolver(QueueSchema),
    defaultValues: {
      action: action,
      reject_reason: '',
    },
  });

  const handleSubmit = (data: QueueDTO) => {
    onConfirm(data);
    form.reset();
    onOpenChange(false);
  };

  const handleCancel = () => {
    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-white">
        <DialogHeader>
          <DialogTitle>
            {action === 'approve' ? 'Duyệt yêu cầu' : 'Từ chối yêu cầu'}
          </DialogTitle>
          <DialogDescription>
            {action === 'approve'
              ? 'Bạn có chắc chắn muốn duyệt yêu cầu này?'
              : 'Vui lòng nhập lý do từ chối yêu cầu này.'}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            {action === 'reject' && (
              <FormField
                control={form.control}
                name="reject_reason"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lý do từ chối *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Nhập lý do từ chối..."
                        className="min-h-[100px] resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleCancel}>
                Hủy
              </Button>
              <Button
                type="submit"
                className={`${action === 'approve' ? 'bg-green-700 hover:bg-green-500 text-white' : 'bg-red-700 hover:bg-red-500 text-white'}`}
              >
                {action === 'approve' ? 'Duyệt' : 'Từ chối'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
