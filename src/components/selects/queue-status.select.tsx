'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui';

interface QueueStatusSelectProps {
  selectedStatus: string;
  handleStatusChange: (value: string) => void;
}

export const QueueStatusSelect: React.FC<QueueStatusSelectProps> = ({
  selectedStatus,
  handleStatusChange,
}) => {
  const getDisplayLabel = (value: string) => {
    switch (value) {
      case 'all':
        return 'Tất cả';
      case 'pending':
        return 'Đang chờ duyệt';
      case 'approved':
        return 'Đã duyệt';
      case 'rejected':
        return 'Đã từ chối';
      default:
        return 'Chọn trạng thái';
    }
  };

  return (
    <Select value={selectedStatus} onValueChange={handleStatusChange}>
      <SelectTrigger className="w-[150px] rounded-md px-4 bg-white">
        <SelectValue placeholder="Chọn trạng thái">
          {getDisplayLabel(selectedStatus)}
        </SelectValue>
      </SelectTrigger>
      <SelectContent
        className="rounded-md bg-white min-w-[150px]"
        align="start"
      >
        <SelectItem value="all" className="rounded-md">
          Tất cả
        </SelectItem>
        <SelectItem value="pending" className="rounded-md">
          Đang chờ duyệt
        </SelectItem>
        <SelectItem value="approved" className="rounded-md">
          Đã duyệt
        </SelectItem>
        <SelectItem value="rejected" className="rounded-md">
          Đã từ chối
        </SelectItem>
      </SelectContent>
    </Select>
  );
};
