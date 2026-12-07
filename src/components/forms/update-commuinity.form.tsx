'use client';

import {
  Button,
  Calendar,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Textarea,
} from '@/src/components/ui';
import { format } from 'date-fns';
import { CalendarIcon, Trash2 } from 'lucide-react';
import React, { useState } from 'react';

import UpdateFile from '@/src/components/design/upload.design';
import { useUpdateCommunity } from '@/src/hooks';
import { UpdateCommuinityDialogProps } from '@/src/types';
import { UpdateCommunityDTO } from '@/src/types/dtos';
import { toast } from 'sonner';

export const UpdateCommuinityDialog: React.FC<UpdateCommuinityDialogProps> = ({
  open,
  onOpenChange,
  community_id,
  initialData,
}) => {
  const [formData, setFormData] = useState<UpdateCommunityDTO>({
    title: '',
    content: '',
    founding_date: undefined,
    image_id: '',
  });

  const [date, setDate] = useState<Date>();
  const [uploadedImage, setUploadedImage] = useState<{
    id: string;
    url: string;
    file_name: string;
  } | null>(null);
  const [uploadKey, setUploadKey] = useState(0);

  const updateCommuinityMutation = useUpdateCommunity(community_id);

  // Load initial data when dialog opens
  React.useEffect(() => {
    if (open && initialData) {
      setFormData({
        title: initialData.title || '',
        content: initialData.content || '',
        founding_date: initialData.founding_date
          ? new Date(initialData.founding_date).toISOString()
          : undefined,
        image_id: initialData.media?.id || '',
      });

      if (initialData.founding_date) {
        setDate(new Date(initialData.founding_date));
      }

      if (initialData.media) {
        setUploadedImage({
          id: initialData.media.id,
          url: initialData.media.url,
          file_name: 'image',
        });
      }
    }
  }, [open, initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error('Tiêu đề là bắt buộc');
      return;
    }

    if (!formData.image_id) {
      toast.error('Ảnh bìa là bắt buộc');
      return;
    }

    try {
      // Convert date to ISO string if exists
      const submitData = {
        ...formData,
        founding_date: date ? date.toISOString() : undefined,
      };

      await updateCommuinityMutation.mutateAsync(submitData);
      toast.success('Cập nhật cộng đoàn thành công!');
      onOpenChange(false);
      // Reset form
      setFormData({
        title: '',
        content: '',
        founding_date: undefined,
        image_id: '',
      });
      setDate(undefined);
      setUploadedImage(null);
      setUploadKey((prev) => prev + 1);
    } catch (error: any) {
      toast.error(error.message || 'Lỗi khi tạo cộng đoàn');
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    // Reset form when closing
    setFormData({
      title: '',
      content: '',
      founding_date: undefined,
      image_id: '',
    });
    setDate(undefined);
    setUploadedImage(null);
    setUploadKey((prev) => prev + 1);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-white border-gray-300">
        <DialogHeader>
          <DialogTitle>Cập Nhật Cộng Đoàn</DialogTitle>
          <DialogDescription>Chỉnh sửa thông tin cộng đoàn</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">
                Tên Cộng Đoàn <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                placeholder="Nhập tên cộng đoàn"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
                className="rounded-md border-gray-300"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="founding_date">Ngày Thành Lập</Label>
              <div className="flex gap-2">
                <Input
                  type="date"
                  value={date ? format(date, 'yyyy-MM-dd') : ''}
                  onChange={(e) => {
                    const newDate = e.target.value
                      ? new Date(e.target.value)
                      : undefined;
                    setDate(newDate);
                  }}
                  className="flex-1 rounded-md border-gray-300"
                  placeholder="YYYY-MM-DD"
                />
                <Popover>
                  <PopoverTrigger asChild>
                    <Button type="button" variant="outline" className="px-3">
                      <CalendarIcon className="h-4 w-4" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white" align="start">
                    <Calendar
                      mode="single"
                      className="bg-white"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      captionLayout="dropdown"
                      fromYear={1900}
                      toYear={new Date().getFullYear()}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="content">Nội Dung</Label>
              <Textarea
                id="content"
                placeholder="Nhập nội dung về cộng đoàn"
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                rows={3}
                className="rounded-md border-gray-300"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="image">
                Ảnh Bìa <span className="text-red-500">*</span>
              </Label>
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
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={updateCommuinityMutation.isPending}
              className="border-main text-main rounded-md bg-white"
            >
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={updateCommuinityMutation.isPending}
              className="bg-main text-white rounded-md hover:bg-main-700"
            >
              {updateCommuinityMutation.isPending
                ? 'Đang Cập Nhật...'
                : 'Cập Nhật'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
