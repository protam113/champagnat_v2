import { endpoints, handleAPI } from '@/src/apis';
import { ERROR_MESSAGE } from '@/src/types';
import { AddScheduleDTO } from '@/src/types/dtos';
import { Filters } from '@/src/types/types/base/base.type';
import { FetchSchedulesResponse } from '@/src/types/types/event/event.type';
import { buildQueryParams } from '@/src/utils/helpers/query.helper';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const fetchSchedules = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchSchedulesResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.schedules}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useSchedules = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchSchedulesResponse, Error>({
    queryKey: ['schedule', 'list', page, filters, refreshKey],
    queryFn: () => fetchSchedules(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const deletePost = async (postId: string) => {
  if (!endpoints.schedule) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(endpoints.schedule(postId), 'DELETE');
  return response;
};

const useDeleteSchedule = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (postId: string) => {
      return deletePost(postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['schedule', 'list'] });
      handleSuccess(response, 'Xóa lễ thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const AddSchedule = async (newData: AddScheduleDTO) => {
  const response = await handleAPI(`${endpoints.schedules}`, 'POST', newData);
  return response;
};

const useAddSchedule = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newData: AddScheduleDTO) => {
      return AddSchedule(newData);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['schedule'] });
      handleSuccess(response, 'Thêm lễ thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export { useAddSchedule, useDeleteSchedule, useSchedules };
