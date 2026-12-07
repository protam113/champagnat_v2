import { endpoints, handleAPI } from '@/src/apis';
import { FetchBannersResponse } from '@/src/types/types/banner/banner.type';
import { Filters } from '@/src/types/types/base/base.type';
import { buildQueryParams } from '@/src/utils/helpers/query.helper';
import { useQuery } from '@tanstack/react-query';

const fetchBanners = async (
  pageParam = 1,
  filters: Filters,
  pageSize?: number
): Promise<FetchBannersResponse> => {
  const queryString = buildQueryParams(filters, pageParam, pageSize);
  const response = await handleAPI(
    `${endpoints.banners}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useBanners = (
  page: number,
  filters: Filters = {},
  refreshKey: number,
  pageSize?: number
) => {
  return useQuery<FetchBannersResponse, Error>({
    queryKey: ['banner', 'list', page, filters, refreshKey, pageSize],
    queryFn: () => fetchBanners(page, filters, pageSize),
    enabled: page > 0,
    staleTime: 60000,
  });
};

export { useBanners };
