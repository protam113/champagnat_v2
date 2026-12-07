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
import { useCreateCategory } from '@/src/hooks';
import { CategoryType } from '@/src/types';
import { CreateCategoryDTO } from '@/src/types/dtos';
import { toast } from 'sonner';

interface CreateCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type?: string;
}

export const CreateCategoryDialog: React.FC<CreateCategoryDialogProps> = ({
  open,
  onOpenChange,
  type,
}) => {
  const [formData, setFormData] = useState<CreateCategoryDTO>({
    title: '',
    description: '',
    type: (type as CategoryType) || CategoryType.BLOG,
    image_id: '',
  });

  const [uploadedImage, setUploadedImage] = useState<{
    id: string;
    url: string;
    file_name: string;
  } | null>(null);
  const [uploadKey, setUploadKey] = useState(0);

  const createCategoryMutation = useCreateCategory();

  // Update type when prop changes
  useEffect(() => {
    if (type) {
      setFormData((prev) => ({ ...prev, type: type as CategoryType }));
    }
  }, [type]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error('Tiêu đề là bắt buộc');
      return;
    }

    try {
      await createCategoryMutation.mutateAsync(formData);
      toast.success('Tạo danh mục thành công!');
      onOpenChange(false);
      // Reset form
      setFormData({
        title: '',
        description: '',
        type: (type as CategoryType) || CategoryType.BLOG,
        image_id: '',
      });
      setUploadedImage(null);
      setUploadKey((prev) => prev + 1);
    } catch (error: any) {
      toast.error(error.message || 'Lỗi khi tạo danh mục');
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    // Reset form when closing
    setFormData({
      title: '',
      description: '',
      type: (type as CategoryType) || CategoryType.BLOG,
      image_id: '',
    });
    setUploadedImage(null);
    setUploadKey((prev) => prev + 1);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-white border-gray-300">
        <DialogHeader>
          <DialogTitle>Tạo Danh Mục Mới</DialogTitle>
          <DialogDescription>
            Điền đầy đủ thông tin để tạo danh mục mới
          </DialogDescription>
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
                          file_name: mediaData.file_name || 'image',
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

            {!type && (
              <div className="flex justify-between">
                <div className="grid gap-2">
                  <Label htmlFor="type">
                    Loại <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) =>
                      setFormData({ ...formData, type: value as CategoryType })
                    }
                  >
                    <SelectTrigger
                      id="type"
                      className="border-gray-300 rounded-md bg-white"
                    >
                      <SelectValue placeholder="Chọn loại" />
                    </SelectTrigger>
                    <SelectContent className="border-gray-300 rounded-md bg-white">
                      <SelectItem value={CategoryType.BLOG}>
                        Giáo Hội
                      </SelectItem>
                      <SelectItem value={CategoryType.NEWS}>Tin Tức</SelectItem>
                      <SelectItem value={CategoryType.DOCUMENT}>
                        Tư Liệu
                      </SelectItem>
                      <SelectItem value={CategoryType.MISSION}>
                        Sứ Vụ
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={createCategoryMutation.isPending}
              className="border-main text-main rounded-md bg-white"
            >
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={createCategoryMutation.isPending}
              className="bg-main text-white rounded-md hover:bg-main-700"
            >
              {createCategoryMutation.isPending ? 'Đang Tạo...' : 'Tạo'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
