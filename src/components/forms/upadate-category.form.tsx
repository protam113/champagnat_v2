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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from '@/src/components/ui';
import { Trash2 } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import UpdateFile from '@/src/components/design/upload.design';
import { useUpdateCategory } from '@/src/hooks';
import { CategoryResponse, CategoryStatus } from '@/src/types';
import { UpdateCategoryDTO } from '@/src/types/dtos';
import { toast } from 'sonner';

interface UpdateCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: CategoryResponse | null;
}

export const UpdateCategoryDialog: React.FC<UpdateCategoryDialogProps> = ({
  open,
  onOpenChange,
  category,
}) => {
  const [formData, setFormData] = useState<UpdateCategoryDTO>({
    title: '',
    description: '',
    image_id: '',
    status: CategoryStatus.ACTIVE,
  });

  const [uploadedImage, setUploadedImage] = useState<{
    id: string;
    url: string;
    file_name: string;
  } | null>(null);
  const [uploadKey, setUploadKey] = useState(0);

  const updateCategoryMutation = useUpdateCategory(category?.id || '');

  // Load category data when dialog opens
  useEffect(() => {
    if (category) {
      setFormData({
        title: category.title,
        description: category.description || '',
        image_id: category.media?.id || '',
        status: category.status,
      });

      if (category.media) {
        setUploadedImage({
          id: category.media.id,
          url: category.media.url,
          file_name: 'image',
        });
      } else {
        setUploadedImage(null);
      }
    }
  }, [category]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error('Tiêu đề là bắt buộc');
      return;
    }

    if (!category?.id) {
      toast.error('Không tìm thấy danh mục');
      return;
    }

    try {
      await updateCategoryMutation.mutateAsync(formData);
      onOpenChange(false);
    } catch (error: any) {
      toast.error(error.message || 'Lỗi khi cập nhật danh mục');
    }
  };

  const handleClose = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-white border-gray-300">
        <DialogHeader>
          <DialogTitle>Cập Nhật Danh Mục</DialogTitle>
          <DialogDescription>Chỉnh sửa thông tin danh mục</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">
                Tên Danh Mục <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                placeholder="Nhập tên danh mục"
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
                placeholder="Nhập mô tả danh mục"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={3}
                className="rounded-md border-gray-300"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="image">Ảnh Banner</Label>
              <div>
                {!uploadedImage ? (
                  <UpdateFile
                    key={uploadKey}
                    onUploadSuccess={(_file, mediaData) => {
                      if (mediaData) {
                        setUploadedImage({
                          id: mediaData.id,
                          url: mediaData.url,
                          file_name: 'image',
                        });
                        setFormData({ ...formData, image_id: mediaData.id });
                      }
                    }}
                    onUploadError={(error) => {
                      toast.error(error);
                    }}
                  />
                ) : (
                  <div className="relative group">
                    <div className="w-full h-48 rounded-lg overflow-hidden border border-gray-200">
                      <img
                        src={uploadedImage.url}
                        alt={uploadedImage.file_name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setUploadedImage(null);
                        setFormData({ ...formData, image_id: '' });
                        setUploadKey((prev) => prev + 1);
                      }}
                      className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Xóa ảnh"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <p className="text-sm text-gray-600 mt-2 truncate">
                      {uploadedImage.file_name}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="status">
                Trạng Thái <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value) =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger
                  id="status"
                  className="border-gray-300 rounded-md bg-white"
                >
                  <SelectValue placeholder="Chọn trạng thái" />
                </SelectTrigger>
                <SelectContent className="border-gray-300 rounded-md bg-white">
                  <SelectItem value={CategoryStatus.ACTIVE}>Show</SelectItem>
                  <SelectItem value={CategoryStatus.INACTIVE}>Hide</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={updateCategoryMutation.isPending}
              className="border-main text-main rounded-md bg-white"
            >
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={updateCategoryMutation.isPending}
              className="bg-main text-white rounded-md hover:bg-main-700"
            >
              {updateCategoryMutation.isPending
                ? 'Đang Cập Nhật...'
                : 'Cập Nhật'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
