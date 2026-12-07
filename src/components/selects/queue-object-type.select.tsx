'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui';

interface QueueObjectTypeSelectProps {
  selectedType: string;
  handleTypeChange: (value: string) => void;
}

export const QueueObjectTypeSelect: React.FC<QueueObjectTypeSelectProps> = ({
  selectedType,
  handleTypeChange,
}) => {
  const getDisplayLabel = (value: string) => {
    switch (value) {
      case 'all':
        return 'Tất cả';
      case 'post':
        return 'Bài viết';
      case 'event':
        return 'Sự kiện';
      case 'donation':
        return 'Quyên góp';
      case 'banner':
        return 'Banner';
      case 'category':
        return 'Danh mục';
      case 'community':
        return 'Cộng đồng';
      default:
        return 'Chọn loại';
    }
  };

  return (
    <Select value={selectedType} onValueChange={handleTypeChange}>
      <SelectTrigger className="w-[150px] rounded-md px-4 bg-white">
        <SelectValue placeholder="Chọn loại">
          {getDisplayLabel(selectedType)}
        </SelectValue>
      </SelectTrigger>
      <SelectContent
        className="rounded-md bg-white min-w-[150px]"
        align="start"
      >
        <SelectItem value="all" className="rounded-md">
          Tất cả
        </SelectItem>
        <SelectItem value="post" className="rounded-md">
          Bài viết
        </SelectItem>
        <SelectItem value="event" className="rounded-md">
          Sự kiện
        </SelectItem>
        <SelectItem value="donation" className="rounded-md">
          Quyên góp
        </SelectItem>
        <SelectItem value="banner" className="rounded-md">
          Banner
        </SelectItem>
        <SelectItem value="category" className="rounded-md">
          Danh mục
        </SelectItem>
        <SelectItem value="community" className="rounded-md">
          Cộng đồng
        </SelectItem>
      </SelectContent>
    </Select>
  );
};
