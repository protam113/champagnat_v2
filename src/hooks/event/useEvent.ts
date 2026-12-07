import { endpoints, handleAPI } from '@/src/apis';
import { ERROR_MESSAGE } from '@/src/types';
import { UpdateDonationDTO } from '@/src/types/dtos/donation/dto';
import { CreateEventDTO } from '@/src/types/dtos/event/dto';
import { MessageDetailResponse } from '@/src/types/responses/message/data.response';
import { Filters } from '@/src/types/types/base/base.type';
import { FetchEventsResponse } from '@/src/types/types/event/event.type';
import { buildQueryParams } from '@/src/utils/helpers/query.helper';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const CreateEvent = async (newEvent: CreateEventDTO) => {
  const response = await handleAPI(`${endpoints.events}`, 'POST', newEvent);
  return response;
};

const useCreateEvent = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newEvent: CreateEventDTO) => {
      return CreateEvent(newEvent);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['event'] });
      handleSuccess(response, 'Tạo sự kiện thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const fetchEvents = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchEventsResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.events}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useEvents = (page: number, filters: Filters = {}, refreshKey: number) => {
  return useQuery<FetchEventsResponse, Error>({
    queryKey: ['event', 'list', page, filters, refreshKey],
    queryFn: () => fetchEvents(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const fetchEventDetail = async (
  slug: string
): Promise<MessageDetailResponse> => {
  if (!endpoints.event_slug) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(`${endpoints.event_slug(slug)}`, 'GET');
  return response.data;
};

const useEventDetail = (slug: string, refreshKey: number) => {
  return useQuery<MessageDetailResponse, Error>({
    queryKey: ['event', 'detail', slug, refreshKey],
    queryFn: () => fetchEventDetail(slug),
    enabled: true,
    staleTime: 60000,
  });
};

const deletePost = async (postId: string) => {
  if (!endpoints.post) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(endpoints.event(postId), 'DELETE');
  return response;
};

const useDeleteEvent = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (postId: string) => {
      return deletePost(postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['event', 'list'] });
      handleSuccess(response, 'Xóa sự kiện thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const UpdatePost = async (updatePost: UpdateDonationDTO, postId: string) => {
  const response = await handleAPI(
    `${endpoints.event(postId)}`,
    'PATCH',
    updatePost
  );
  return response;
};

const useUpdateEvent = (postId: string) => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (updatePost: UpdateDonationDTO) => {
      return UpdatePost(updatePost, postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['event'] });
      handleSuccess(response, 'Cập nhật sự kiện thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export {
  useCreateEvent,
  useDeleteEvent,
  useEventDetail,
  useEvents,
  useUpdateEvent,
};
