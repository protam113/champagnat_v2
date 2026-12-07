import { endpoints, handleAPI } from '@/src/apis';
import { useQuery } from '@tanstack/react-query';

import { Filters } from '@/src/types/types/base/base.type';
import { FetchLoginListResponse } from '@/src/types/types/user/user.type';
import { buildQueryParams } from '../../utils';

const fetchHistoryList = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchLoginListResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.histories}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useHistoryList = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchLoginListResponse, Error>({
    queryKey: ['history', 'list', page, filters, refreshKey],
    queryFn: () => fetchHistoryList(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const fetchMyistoryList = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchLoginListResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.my_histories}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useMyHistoryList = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchLoginListResponse, Error>({
    queryKey: ['history', 'list', page, filters, refreshKey],
    queryFn: () => fetchMyistoryList(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

export { useHistoryList, useMyHistoryList };
