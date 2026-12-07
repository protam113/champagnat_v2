'use client';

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
  Input,
} from '@/src/components/ui';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';

import { useCreatePosition } from '@/src/hooks';
import { CreatePositionDTO, CreatePositionSchema } from '@/src/types/dtos';
import { CreateMemberDialogProps } from '@/src/types/types/community/community.prop';
import { toast } from 'sonner';

export const CreatePositionDialog: React.FC<CreateMemberDialogProps> = ({
  open,
  onOpenChange,
  community_id,
}) => {
  const form = useForm<CreatePositionDTO>({
    resolver: zodResolver(CreatePositionSchema),
    mode: 'onChange',
    defaultValues: {
      title: '',
      description: '',
      community_id: community_id || '',
    },
  });

  // Update community_id when prop changes
  React.useEffect(() => {
    if (community_id) {
      form.setValue('community_id', community_id);
    }
  }, [community_id, form]);

  const createPosition = useCreatePosition();

  const onSubmit = async (data: CreatePositionDTO) => {
    try {
      await createPosition.mutateAsync(data);
      toast.success('Thêm thành viên thành công!');
      onOpenChange(false);
      form.reset();
    } catch (error: any) {
      console.error('Error creating member:', error);
      toast.error(error.message || 'Lỗi khi thêm thành viên');
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto bg-white border-gray-300">
        <DialogHeader>
          <DialogTitle>Thêm Vai Trò Cộng Đoàn</DialogTitle>
          <DialogDescription>
            Điền đầy đủ thông tin để thêm thành viên mới
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            {/* Two column layout */}
            <div className="gap-4 space-y-6 mb-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Tên Vai Trò <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập tên vai trò"
                        {...field}
                        className="rounded-md border-gray-300"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Mô Tả Vai Trò <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập mô tả vai trò"
                        {...field}
                        className="rounded-md border-gray-300"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={createPosition.isPending}
                className="border-main text-main rounded-md bg-white"
              >
                Hủy
              </Button>
              <Button
                type="button"
                onClick={async () => {
                  const isValid = await form.trigger();
                  if (isValid) {
                    const data = form.getValues();
                    onSubmit(data);
                  } else {
                  }
                }}
                disabled={createPosition.isPending}
                className="bg-main text-white rounded-md hover:bg-main-700"
              >
                {createPosition.isPending ? 'Đang Tạo...' : 'Tạo'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
