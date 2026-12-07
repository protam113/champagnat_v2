import { useHistoryList, useMyHistoryList } from '@/src/hooks';
import { Filters } from '@/src/types/types/base/base.type';

export const HistoryList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useHistoryList(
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

  const histories = data?.results ?? [];

  return {
    histories,
    isLoading,
    isError,
    pagination,
  };
};

export const MyHistoryList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useMyHistoryList(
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

  const histories = data?.results ?? [];

  return {
    histories,
    isLoading,
    isError,
    pagination,
  };
};
