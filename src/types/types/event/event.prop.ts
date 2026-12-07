import { EventResponse } from '../../responses/event/data.response';
import { PaginationData } from '../base/base.type';

export interface EventTableProps {
  posts: EventResponse[];
  isLoading: boolean;
  isError: boolean;
  refreshKey: () => void;
}

export interface PubPostSectionsProps {
  href: string;
  data: any[];
  isLoading: boolean;
  isError: boolean;
  pagination: PaginationData;
  currentPage: number;
  onPageChange: (page: number) => void;
  title?: string;
}
