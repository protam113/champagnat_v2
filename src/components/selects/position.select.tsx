'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui';
import { PositionList } from '@/src/libs';
import { PostPositionSelectProps } from '@/src/types/types/community/community.prop';

export const MemberPositionSelect: React.FC<PostPositionSelectProps> = ({
  selectedPosition,
  handlePositionChange,
  community_id,
  defaultPosition,
}) => {
  const filters = {
    ...(community_id && { community_id }),
  };

  const { positions, isLoading } = PositionList(1, filters, 0);

  // Sử dụng defaultCategory nếu selectedCategory trống
  const currentValue = selectedPosition || defaultPosition || '';

  return (
    <Select value={currentValue} onValueChange={handlePositionChange}>
      <SelectTrigger className="w-[180px] rounded-md px-4 h-16 bg-white">
        <SelectValue placeholder="Chọn danh mục" />
      </SelectTrigger>
      <SelectContent
        className="rounded-md bg-white min-w-[180px] "
        align="start"
        position="popper"
        sideOffset={5}
      >
        <SelectItem value="all" className="rounded-md">
          Tất cả
        </SelectItem>
        {isLoading ? (
          <SelectItem value="loading" disabled className="rounded-md">
            Đang tải...
          </SelectItem>
        ) : (
          positions?.map((category) => (
            <SelectItem
              key={category.id}
              value={category.id}
              className="rounded-md"
            >
              {category.title}
            </SelectItem>
          ))
        )}
      </SelectContent>
    </Select>
  );
};
