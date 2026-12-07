import { endpoints, handleAPI } from '@/src/apis';
import { ERROR_MESSAGE } from '@/src/types';
import {
  CreateMessageDTO,
  UpdateMessageDTO,
} from '@/src/types/dtos/message/dto';
import { MessageDetailResponse } from '@/src/types/responses/message/data.response';
import { Filters } from '@/src/types/types/base/base.type';
import { FetchMessagesResponse } from '@/src/types/types/message/message.type';
import { buildQueryParams } from '@/src/utils/helpers/query.helper';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const CreateMessage = async (newMessage: CreateMessageDTO) => {
  const response = await handleAPI(`${endpoints.messages}`, 'POST', newMessage);
  return response;
};

const useCreateMessage = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newMessage: CreateMessageDTO) => {
      return CreateMessage(newMessage);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['message'] });
      handleSuccess(response, 'Tạo tin nhắn thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const fetchMessages = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchMessagesResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.messages}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useMessages = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchMessagesResponse, Error>({
    queryKey: ['message', 'list', page, filters, refreshKey],
    queryFn: () => fetchMessages(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const fetchMessageDetail = async (
  slug: string
): Promise<MessageDetailResponse> => {
  if (!endpoints.message_slug) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(`${endpoints.message_slug(slug)}`, 'GET');
  return response.data;
};

const useMessageDetail = (slug: string, refreshKey: number) => {
  return useQuery<MessageDetailResponse, Error>({
    queryKey: ['message', 'detail', slug, refreshKey],
    queryFn: () => fetchMessageDetail(slug),
    enabled: true,
    staleTime: 60000,
  });
};

const deletePost = async (postId: string) => {
  if (!endpoints.message) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(endpoints.message(postId), 'DELETE');
  return response;
};

const useDeleteMessage = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (postId: string) => {
      return deletePost(postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['message', 'list'] });
      handleSuccess(response, 'Xóa tin nhắn thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const UpdatePost = async (updatePost: UpdateMessageDTO, postId: string) => {
  const response = await handleAPI(
    `${endpoints.message(postId)}`,
    'PATCH',
    updatePost
  );
  return response;
};

const useUpdateMessage = (postId: string) => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (updatePost: UpdateMessageDTO) => {
      return UpdatePost(updatePost, postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['message'] });
      handleSuccess(response, 'Cập nhật tin nhắn thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export {
  useCreateMessage,
  useDeleteMessage,
  useMessageDetail,
  useMessages,
  useUpdateMessage,
};
