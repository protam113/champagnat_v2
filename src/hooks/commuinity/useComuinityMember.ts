import { endpoints, handleAPI } from '@/src/apis';
import {
  ERROR_MESSAGE,
  FetchCommunityMembersResponse,
  Filters,
} from '@/src/types';
import { CreateMemberDTO, UpdateMemberDTO } from '@/src/types/dtos';
import { buildQueryParams } from '@/src/utils';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const fetchCommunityMembers = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchCommunityMembersResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.community_members}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useCommunityMember = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchCommunityMembersResponse, Error>({
    queryKey: ['community_member', 'list', page, filters, refreshKey],
    queryFn: () => fetchCommunityMembers(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const CreateMember = async (newData: CreateMemberDTO) => {
  const response = await handleAPI(
    `${endpoints.community_members}`,
    'POST',
    newData
  );
  return response;
};

const useCreateMember = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newData: CreateMemberDTO) => {
      return CreateMember(newData);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['community_member'] });
      handleSuccess(response, 'Thêm thành viên thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const deletePost = async (postId: string) => {
  if (!endpoints.community_member) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(
    endpoints.community_member(postId),
    'DELETE'
  );
  return response;
};

const useDeleteMember = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (postId: string) => {
      return deletePost(postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: ['community_member', 'list'],
      });
      handleSuccess(response, 'Xóa thành viên thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const UpdatePost = async (updatePost: UpdateMemberDTO, postId: string) => {
  const response = await handleAPI(
    `${endpoints.community_member(postId)}`,
    'PATCH',
    updatePost
  );
  return response;
};

const useUpdateMember = (postId: string) => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (updatePost: UpdateMemberDTO) => {
      return UpdatePost(updatePost, postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['community_member'] });
      handleSuccess(response, 'Xóa vai trò thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export {
  useCommunityMember,
  useCreateMember,
  useDeleteMember,
  useUpdateMember,
};
