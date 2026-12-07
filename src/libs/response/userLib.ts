import { useInactiveUserList, useUserList } from '@/src/hooks';
import type { Filters } from '@/src/types';

export const UserList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useUserList(
    currentPage,
    filters,
    refreshKey
  );

  const pagination = data?.pagination ?? {
    page: 1,
    total_page: 1,
    total: 0,
  };

  const users = Array.isArray(data?.results) ? data.results : [];

  return {
    users,
    isLoading,
    isError,
    pagination,
  };
};

export const InactiveList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useInactiveUserList(
    currentPage,
    filters,
    refreshKey
  );

  const pagination = data?.pagination ?? {
    page: 1,
    total_page: 1,
    total: 0,
  };

  const users = Array.isArray(data?.results) ? data.results : [];

  return {
    users,
    isLoading,
    isError,
    pagination,
  };
};
