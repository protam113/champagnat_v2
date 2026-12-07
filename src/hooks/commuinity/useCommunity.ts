import { endpoints, handleAPI } from '@/src/apis';
import {
  CommunityResponse,
  ERROR_MESSAGE,
  FetchCommunitiesResponse,
  Filters,
} from '@/src/types';
import { CreateCommunityDTO, UpdateCommunityDTO } from '@/src/types/dtos';
import { buildQueryParams } from '@/src/utils';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const CreateCommunity = async (newData: CreateCommunityDTO) => {
  const response = await handleAPI(`${endpoints.communities}`, 'POST', newData);
  return response;
};

const useCreateCommunity = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newData: CreateCommunityDTO) => {
      return CreateCommunity(newData);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['community'] });
      handleSuccess(response, 'Tạo cộng đoàn thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const fetchCommunities = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchCommunitiesResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.communities}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useCommunities = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchCommunitiesResponse, Error>({
    queryKey: ['community', 'list', page, filters, refreshKey],
    queryFn: () => fetchCommunities(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const fetchCommuinityDetail = async (
  id: string
): Promise<CommunityResponse> => {
  if (!endpoints.community) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(`${endpoints.community(id)}`, 'GET');
  return response.data;
};

const useCommmuinityDetail = (id: string, refreshKey: number) => {
  return useQuery<CommunityResponse, Error>({
    queryKey: ['community', 'detail', id, refreshKey],
    queryFn: () => fetchCommuinityDetail(id),
    enabled: true,
    staleTime: 60000,
  });
};

const deletePost = async (postId: string) => {
  if (!endpoints.community) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(endpoints.community(postId), 'DELETE');
  return response;
};

const useDeleteCommunity = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (postId: string) => {
      return deletePost(postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['community', 'list'] });
      handleSuccess(response, 'Xóa cộng đoàn thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const UpdatePost = async (updatePost: UpdateCommunityDTO, postId: string) => {
  const response = await handleAPI(
    `${endpoints.community(postId)}`,
    'PATCH',
    updatePost
  );
  return response;
};

const useUpdateCommunity = (postId: string) => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (updatePost: UpdateCommunityDTO) => {
      return UpdatePost(updatePost, postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['community'] });
      handleSuccess(response, 'Cập nhật cộng đoàn thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export {
  useCommmuinityDetail,
  useCommunities,
  useCreateCommunity,
  useDeleteCommunity,
  useUpdateCommunity,
};
