import { useComments } from '@/src/hooks';
import { Filters } from '@/src/types';

export const CommentList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useComments(
    currentPage,
    filters,
    refreshKey
  );

  const pagination = data?.pagination ?? {
    page: 1,
    total_page: 1,
    total: 0,
  };

  const comments = data?.results ?? [];

  return {
    comments,
    isLoading,
    isError,
    pagination,
  };
};
