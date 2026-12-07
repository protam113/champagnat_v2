'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui';

interface QueueActionSelectProps {
  selectedAction: string;
  handleActionChange: (value: string) => void;
}

export const QueueActionSelect: React.FC<QueueActionSelectProps> = ({
  selectedAction,
  handleActionChange,
}) => {
  const getDisplayLabel = (value: string) => {
    switch (value) {
      case 'all':
        return 'Tất cả';
      case 'create':
        return 'Tạo mới';
      case 'update':
        return 'Cập nhật';
      case 'delete':
        return 'Xóa';
      case 'activate':
        return 'Kích hoạt';
      case 'deactivate':
        return 'Vô hiệu hóa';
      default:
        return 'Chọn hành động';
    }
  };

  return (
    <Select value={selectedAction} onValueChange={handleActionChange}>
      <SelectTrigger className="w-[150px] rounded-md px-4 bg-white">
        <SelectValue placeholder="Chọn hành động">
          {getDisplayLabel(selectedAction)}
        </SelectValue>
      </SelectTrigger>
      <SelectContent
        className="rounded-md bg-white min-w-[150px]"
        align="start"
      >
        <SelectItem value="all" className="rounded-md">
          Tất cả
        </SelectItem>
        <SelectItem value="create" className="rounded-md">
          Tạo mới
        </SelectItem>
        <SelectItem value="update" className="rounded-md">
          Cập nhật
        </SelectItem>
        <SelectItem value="delete" className="rounded-md">
          Xóa
        </SelectItem>
        <SelectItem value="activate" className="rounded-md">
          Kích hoạt
        </SelectItem>
        <SelectItem value="deactivate" className="rounded-md">
          Vô hiệu hóa
        </SelectItem>
      </SelectContent>
    </Select>
  );
};
