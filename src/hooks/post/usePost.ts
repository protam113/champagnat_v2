import { endpoints, handleAPI } from '@/src/apis';
import { ERROR_MESSAGE } from '@/src/types';
import { CreatePostDTO, UpdatePostDTO } from '@/src/types/dtos/post/dto';
import { PostDetailResponse } from '@/src/types/responses/post/data.response';
import { Filters } from '@/src/types/types/base/base.type';
import { FetchPostsResponse } from '@/src/types/types/post/post.type';
import { buildQueryParams } from '@/src/utils/helpers/query.helper';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const CreatePost = async (newPost: CreatePostDTO) => {
  const response = await handleAPI(`${endpoints.posts}`, 'POST', newPost);
  return response;
};

const useCreatePost = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newPost: CreatePostDTO) => {
      return CreatePost(newPost);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['post'] });
      handleSuccess(response, 'Tạo bài viết thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const fetchPosts = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchPostsResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.posts}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const usePosts = (page: number, filters: Filters = {}, refreshKey: number) => {
  return useQuery<FetchPostsResponse, Error>({
    queryKey: ['post', 'list', page, filters, refreshKey],
    queryFn: () => fetchPosts(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const fetchPostDetail = async (slug: string): Promise<PostDetailResponse> => {
  if (!endpoints.post_slug) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(`${endpoints.post_slug(slug)}`, 'GET');
  return response.data;
};

const usePostDetail = (slug: string, refreshKey: number) => {
  return useQuery<PostDetailResponse, Error>({
    queryKey: ['post', 'detail', slug, refreshKey],
    queryFn: () => fetchPostDetail(slug),
    enabled: true,
    staleTime: 60000,
  });
};

const deletePost = async (postId: string) => {
  if (!endpoints.post) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(endpoints.post(postId), 'DELETE');
  return response;
};

const useDeletePost = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (postId: string) => {
      return deletePost(postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['post', 'list'] });
      handleSuccess(response, 'Xóa bài viết thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const UpdatePost = async (updatePost: UpdatePostDTO, postId: string) => {
  const response = await handleAPI(
    `${endpoints.post(postId)}`,
    'PATCH',
    updatePost
  );
  return response;
};

const useUpdatePost = (postId: string) => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (updatePost: UpdatePostDTO) => {
      return UpdatePost(updatePost, postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['post'] });
      handleSuccess(response, 'Cập nhật bài viết thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export { useCreatePost, useDeletePost, usePostDetail, usePosts, useUpdatePost };
