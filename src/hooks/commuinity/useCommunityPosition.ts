import { endpoints, handleAPI } from '@/src/apis';
import {
  ERROR_MESSAGE,
  FetchCommunityPositionsResponse,
  Filters,
} from '@/src/types';
import { CreatePositionDTO, UpdatePositionDTO } from '@/src/types/dtos';
import { buildQueryParams } from '@/src/utils';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const fetchCommunityPositions = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchCommunityPositionsResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.community_positions}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useCommunityPositions = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchCommunityPositionsResponse, Error>({
    queryKey: ['community_position', 'list', page, filters, refreshKey],
    queryFn: () => fetchCommunityPositions(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const CreatePosition = async (newData: CreatePositionDTO) => {
  const response = await handleAPI(
    `${endpoints.community_positions}`,
    'POST',
    newData
  );
  return response;
};

const useCreatePosition = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newData: CreatePositionDTO) => {
      return CreatePosition(newData);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['community_position'] });
      handleSuccess(response, 'Tạo vai trò thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const deletePost = async (postId: string) => {
  if (!endpoints.community_position) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(
    endpoints.community_position(postId),
    'DELETE'
  );
  return response;
};

const useDeletePosition = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (postId: string) => {
      return deletePost(postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: ['community_position', 'list'],
      });
      handleSuccess(response, 'Xóa vai trò thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const UpdatePost = async (updatePost: UpdatePositionDTO, postId: string) => {
  const response = await handleAPI(
    `${endpoints.community_position(postId)}`,
    'PATCH',
    updatePost
  );
  return response;
};

const useUpdatePosition = (postId: string) => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (updatePost: UpdatePositionDTO) => {
      return UpdatePost(updatePost, postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['community_position'] });
      handleSuccess(response, 'Xóa vai trò thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export {
  useCommunityPositions,
  useCreatePosition,
  useDeletePosition,
  useUpdatePosition,
};
