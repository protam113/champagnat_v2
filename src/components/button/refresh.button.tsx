// components/button/RefreshButton.tsx

import { Icons } from '@/src/assets/icons';
import { RefreshButtonProps } from '@/src/types';
import { Button } from '../ui';

export const RefreshButton: React.FC<RefreshButtonProps> = ({
  onClick,
  className = '',
}) => {
  return (
    <Button
      onClick={onClick}
      className={`group ml-2 text-xs bg-main text-white border-2 border-gray-300 hover:bg-primary-700 rounded-md transition-all duration-300 ${className}`}
    >
      <Icons.RefreshCcwDot className="mr-2 transition-transform duration-300 group-hover:rotate-180" />
      Làm mới
    </Button>
  );
};
