'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui';

const PostStatusSelect = ({
  handleStatusChange,
}: {
  handleStatusChange: (value: string) => void;
}) => {
  return (
    <Select onValueChange={handleStatusChange}>
      <SelectTrigger className="w-[120px] rounded-md px-4 bg-white ">
        <SelectValue placeholder="all" />
      </SelectTrigger>
      <SelectContent
        className="rounded-md bg-white min-w-[120px]"
        align="start"
      >
        <SelectItem value="all" className="rounded-md">
          All
        </SelectItem>
        <SelectItem value="show" className="rounded-md">
          Show
        </SelectItem>
        <SelectItem value="hide" className="rounded-md">
          Hide
        </SelectItem>
        <SelectItem value="draft" className="rounded-md">
          Draf
        </SelectItem>
      </SelectContent>
    </Select>
  );
};

export default PostStatusSelect;
