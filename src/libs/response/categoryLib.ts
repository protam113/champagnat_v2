import { useCategories, useCategoryDetail } from '@/src/hooks';
import type { Filters } from '@/src/types';

export const CategoryList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number,
  pageSize?: number
) => {
  const { data, isLoading, isError } = useCategories(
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

  const categories = data?.results ?? [];

  return {
    categories,
    isLoading,
    isError,
    pagination: {
      ...pagination,
      total_page: totalPages,
    },
  };
};

export const CategoryDetail = (slug: string, refreshKey: number) => {
  const { data, isLoading, isError } = useCategoryDetail(slug, refreshKey);

  const category = data;

  return {
    category,
    isLoading,
    isError,
  };
};
