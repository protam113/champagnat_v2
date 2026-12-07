'use client';

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
} from '@/src/components/ui';
import React, { useState } from 'react';

import { useCreateVideo } from '@/src/hooks';
import { AddVideoDTO } from '@/src/types/dtos';
import { toast } from 'sonner';

interface CreateCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AddVideoDialog: React.FC<CreateCategoryDialogProps> = ({
  open,
  onOpenChange,
}) => {
  const [formData, setFormData] = useState<AddVideoDTO>({
    url: '',
  });

  const addVideoMutation = useCreateVideo();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.url.trim()) {
      toast.error('Liên kết là bắt buộc');
      return;
    }

    try {
      await addVideoMutation.mutateAsync(formData);
      toast.success('Vieo thêm thành công!');
      onOpenChange(false);
      // Reset form
      setFormData({
        url: '',
      });
    } catch (error: any) {
      toast.error(error.message || 'Lỗi khi tạo danh mục');
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    // Reset form when closing
    setFormData({
      url: '',
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-white border-gray-300">
        <DialogHeader>
          <DialogTitle>Thêm Video Từ Youtube</DialogTitle>
          <DialogDescription>
            Điền đầy đủ thông tin để thêm video mới
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">
                Link <span className="text-red-500">*</span>
              </Label>
              <Input
                id="url"
                placeholder="Nhập liên kết"
                value={formData.url}
                onChange={(e) =>
                  setFormData({ ...formData, url: e.target.value })
                }
                required
                className="rounded-md border-gray-300"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={addVideoMutation.isPending}
              className="border-main text-main rounded-md bg-white"
            >
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={addVideoMutation.isPending}
              className="bg-main text-white rounded-md hover:bg-main-700"
            >
              {addVideoMutation.isPending ? 'Đang Thêm...' : 'Thêm'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
