import { useBanners } from '@/src/hooks';
import type { Filters } from '@/src/types';

export const BannerList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number,
  pageSize?: number
) => {
  const { data, isLoading, isError } = useBanners(
    currentPage,
    filters,
    refreshKey,
    pageSize
  );

  const pagination = data?.pagination ?? {
    page: 1,
    total: 0,
    limit: pageSize || 10,
    page_size: pageSize || 10,
  };

  const totalPages = Math.ceil(
    pagination.total / (pagination.limit || pageSize || 10)
  );

  const banners = data?.results ?? [];

  return {
    banners,
    isLoading,
    isError,
    pagination: {
      ...pagination,
      total_page: totalPages,
    },
  };
};
