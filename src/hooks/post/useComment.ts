import { endpoints, handleAPI } from '@/src/apis';
import { ERROR_MESSAGE } from '@/src/types';
import { CreateCommentDTO } from '@/src/types/dtos/post/dto';
import { Filters } from '@/src/types/types/base/base.type';
import { FetchCommentsResponse } from '@/src/types/types/post/comment.type';
import { buildQueryParams } from '@/src/utils/helpers/query.helper';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const CreateCmt = async (newPost: CreateCommentDTO) => {
  const response = await handleAPI(`${endpoints.comments}`, 'POST', newPost);
  return response;
};

const useCreateComment = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newPost: CreateCommentDTO) => {
      return CreateCmt(newPost);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['comment'] });
      handleSuccess(response, 'Tạo bình luận thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const fetchComments = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchCommentsResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.comments}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useComments = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchCommentsResponse, Error>({
    queryKey: ['comment', 'list', page, filters, refreshKey],
    queryFn: () => fetchComments(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const deletePost = async (postId: string) => {
  if (!endpoints.post) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(endpoints.comment(postId), 'DELETE');
  return response;
};

const useDeleteComment = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (postId: string) => {
      return deletePost(postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['comment', 'list'] });
      handleSuccess(response, 'Xóa bình luận thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export { useComments, useCreateComment, useDeleteComment };
