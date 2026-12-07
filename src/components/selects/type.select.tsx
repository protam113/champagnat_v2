import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui';

interface TypeSelectProps {
  selectedType: string;
  handleTypeChange: (value: string) => void;
}

export const TypeSelect: React.FC<TypeSelectProps> = ({
  selectedType,
  handleTypeChange,
}) => {
  const getDisplayLabel = (value: string) => {
    switch (value) {
      case 'blog':
        return 'Giáo Hội';
      case 'news':
        return 'Tin Tức';
      case 'document':
        return 'Tư Liệu';
      case 'mission':
        return 'Sứ Vụ';
      default:
        return 'Chọn loại';
    }
  };

  return (
    <div>
      <Select value={selectedType} onValueChange={handleTypeChange}>
        <SelectTrigger className="w-[120px] bg-white">
          <SelectValue placeholder="Chọn loại">
            {getDisplayLabel(selectedType)}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="bg-white" position="popper" sideOffset={5}>
          <SelectItem value="blog">Giáo Hội</SelectItem>
          <SelectItem value="news">Tin Tức</SelectItem>
          <SelectItem value="document">Tư Liệu</SelectItem>
          <SelectItem value="mission">Sứ Vụ</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
