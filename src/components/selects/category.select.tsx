'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui';
import { CategoryList } from '@/src/libs/response/categoryLib';

interface PostCategorySelectProps {
  selectedCategory: string;
  handleCategoryChange: (value: string) => void;
  type?: string;
  defaultCategory?: string;
}

export const PostCategorySelect: React.FC<PostCategorySelectProps> = ({
  selectedCategory,
  handleCategoryChange,
  type,
  defaultCategory,
}) => {
  const filters = {
    ...(type && { type }),
  };

  const { categories, isLoading } = CategoryList(1, filters, 0, 100);

  // Sử dụng defaultCategory nếu selectedCategory trống
  const currentValue = selectedCategory || defaultCategory || '';

  return (
    <Select value={currentValue} onValueChange={handleCategoryChange}>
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
          categories?.map((category) => (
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
