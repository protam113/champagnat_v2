import { useQueues } from '@/src/hooks/queue/useQueue';
import type { Filters } from '@/src/types';

export const QueueList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useQueues(
    currentPage,
    filters,
    refreshKey
  );

  const pagination = data?.pagination ?? {
    page: 1,
    total_page: 1,
    total: 0,
  };

  const queues = data?.results ?? [];

  return {
    queues,
    isLoading,
    isError,
    pagination,
  };
};
