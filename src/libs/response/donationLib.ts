import { useDonationDetail, useDonations } from '@/src/hooks';
import { Filters } from '@/src/types/types/base/base.type';

export const DonationList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useDonations(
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

  const donations = data?.results ?? [];

  return {
    donations,
    isLoading,
    isError,
    pagination,
  };
};

export const DonationDetail = (slug: string, refreshKey: number) => {
  const { data, isLoading, isError } = useDonationDetail(slug, refreshKey);

  const post = data;

  return {
    post,
    isLoading,
    isError,
  };
};
