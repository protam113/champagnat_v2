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
} from '@/src/components/ui';
import { useAddSchedule } from '@/src/hooks';
import { AddScheduleDTO } from '@/src/types/dtos';
import { CreateScheduleDialogProps } from '@/src/types/types/website/website.prop';
import { feastTypeColors } from '@/src/utils/config';
import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';

export const CreateScheduleDialog: React.FC<CreateScheduleDialogProps> = ({
  open,
  onOpenChange,
  selectedDate,
}) => {
  const [formData, setFormData] = useState<AddScheduleDTO>({
    year: '',
    month: '',
    day: '',
    feast_name: '',
    feast_type: '',
  });

  const createScheduleMutation = useAddSchedule();

  // Auto-fill date from selectedDate if provided
  useEffect(() => {
    if (selectedDate) {
      setFormData({
        year: selectedDate.getFullYear().toString(),
        month: (selectedDate.getMonth() + 1).toString(),
        day: selectedDate.getDate().toString(),
        feast_name: '',
        feast_type: '',
      });
    }
  }, [selectedDate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.feast_name.trim()) {
      toast.error('Tên lễ là bắt buộc');
      return;
    }

    if (!formData.feast_type) {
      toast.error('Loại lễ là bắt buộc');
      return;
    }

    // Validate date fields if not from selectedDate
    if (!selectedDate) {
      if (!formData.year || !formData.month || !formData.day) {
        toast.error('Vui lòng nhập đầy đủ ngày tháng năm');
        return;
      }
    }

    try {
      await createScheduleMutation.mutateAsync(formData);
      toast.success('Tạo lễ thành công!');
      handleClose();
    } catch (error: any) {
      toast.error(error.message || 'Lỗi khi tạo lễ');
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    setFormData({
      year: '',
      month: '',
      day: '',
      feast_name: '',
      feast_type: '',
    });
  };

  const feastTypes = Object.keys(feastTypeColors);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-white border-gray-300">
        <DialogHeader>
          <DialogTitle>Thêm Lễ Mới</DialogTitle>
          <DialogDescription>
            Điền đầy đủ thông tin để thêm lễ mới
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            {/* Date fields - only show if no selectedDate */}
            {!selectedDate && (
              <div className="grid grid-cols-3 gap-2">
                <div className="grid gap-2">
                  <Label htmlFor="day">
                    Ngày <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="day"
                    type="number"
                    min="1"
                    max="31"
                    placeholder="DD"
                    value={formData.day}
                    onChange={(e) =>
                      setFormData({ ...formData, day: e.target.value })
                    }
                    required
                    className="rounded-md border-gray-300"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="month">
                    Tháng <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="month"
                    type="number"
                    min="1"
                    max="12"
                    placeholder="MM"
                    value={formData.month}
                    onChange={(e) =>
                      setFormData({ ...formData, month: e.target.value })
                    }
                    required
                    className="rounded-md border-gray-300"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="year">
                    Năm <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="year"
                    type="number"
                    min="2000"
                    max="2100"
                    placeholder="YYYY"
                    value={formData.year}
                    onChange={(e) =>
                      setFormData({ ...formData, year: e.target.value })
                    }
                    required
                    className="rounded-md border-gray-300"
                  />
                </div>
              </div>
            )}

            {/* Show selected date if provided */}
            {selectedDate && (
              <div className="grid gap-2">
                <Label>Ngày đã chọn</Label>
                <div className="p-3 bg-gray-100 rounded-md text-sm">
                  {selectedDate.toLocaleDateString('vi-VN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
              </div>
            )}

            <div className="grid gap-2">
              <Label htmlFor="feast_name">
                Tên Lễ <span className="text-red-500">*</span>
              </Label>
              <Input
                id="feast_name"
                placeholder="Nhập tên lễ"
                value={formData.feast_name}
                onChange={(e) =>
                  setFormData({ ...formData, feast_name: e.target.value })
                }
                required
                className="rounded-md border-gray-300"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="feast_type">
                Loại Lễ <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.feast_type}
                onValueChange={(value) =>
                  setFormData({ ...formData, feast_type: value })
                }
              >
                <SelectTrigger className="rounded-md bg-white border-gray-300">
                  <SelectValue placeholder="Chọn loại lễ" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  {feastTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-3 h-3 rounded ${feastTypeColors[type]}`}
                        />
                        {type}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={createScheduleMutation.isPending}
              className="border-main text-main rounded-md bg-white"
            >
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={createScheduleMutation.isPending}
              className="bg-main text-white rounded-md hover:bg-main-700"
            >
              {createScheduleMutation.isPending ? 'Đang Tạo...' : 'Tạo'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
