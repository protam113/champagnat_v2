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
  Textarea,
} from '@/src/components/ui';
import React, { useEffect, useState } from 'react';

import { useUpdatePosition } from '@/src/hooks';
import { CommunityPositionResponse } from '@/src/types';
import { UpdatePositionDTO } from '@/src/types/dtos';
import { toast } from 'sonner';

interface UpdatePositionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  position: CommunityPositionResponse | null;
}

export const UpdatePositionDialog: React.FC<UpdatePositionDialogProps> = ({
  open,
  onOpenChange,
  position,
}) => {
  const [formData, setFormData] = useState<UpdatePositionDTO>({
    title: '',
    description: '',
  });

  const updateMutation = useUpdatePosition(position?.id || '');

  // Load position data when dialog opens
  useEffect(() => {
    if (position) {
      setFormData({
        title: position.title,
        description: position.description || '',
      });
    }
  }, [position]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error('Tiêu đề là bắt buộc');
      return;
    }

    if (!position?.id) {
      toast.error('Không tìm thấy vai trò');
      return;
    }

    try {
      await updateMutation.mutateAsync(formData);
      onOpenChange(false);
    } catch (error: any) {
      toast.error(error.message || 'Lỗi khi cập nhật vai trò');
    }
  };

  const handleClose = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-white border-gray-300">
        <DialogHeader>
          <DialogTitle>Cập Nhật Vai Trò</DialogTitle>
          <DialogDescription>Chỉnh sửa thông tin vai trò</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">
                Tên Vai Trò <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                placeholder="Nhập tên vai trò"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
                className="rounded-md border-gray-300"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Mô Tả</Label>
              <Textarea
                id="description"
                placeholder="Nhập mô tả vai trò"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={3}
                className="rounded-md border-gray-300"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={updateMutation.isPending}
              className="border-main text-main rounded-md bg-white"
            >
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={updateMutation.isPending}
              className="bg-main text-white rounded-md hover:bg-main-700"
            >
              {updateMutation.isPending ? 'Đang Cập Nhật...' : 'Cập Nhật'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
