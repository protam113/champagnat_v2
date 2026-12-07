import { useEventDetail, useEvents } from '@/src/hooks';
import { Filters } from '@/src/types';

export const EventList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useEvents(
    currentPage,
    filters,
    refreshKey
  );

  const pagination = data?.pagination ?? {
    page: 1,
    total_page: 1,
    total: 0,
    limit: 10,
    page_size: 10,
  };

  const events = data?.results ?? [];

  return {
    events,
    isLoading,
    isError,
    pagination,
  };
};

export const EventDetail = (slug: string, refreshKey: number) => {
  const { data, isLoading, isError } = useEventDetail(slug, refreshKey);

  const post = data;

  return {
    post,
    isLoading,
    isError,
  };
};
