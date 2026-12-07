import { endpoints, handleAPI } from '@/src/apis';
import { ERROR_MESSAGE } from '@/src/types';
import { AddVideoDTO } from '@/src/types/dtos/about/dto';
import { Filters } from '@/src/types/types/base/base.type';
import {
  FetchGalleryResponse,
  FetchVideoResponse,
} from '@/src/types/types/media/data.type';
import { buildQueryParams } from '@/src/utils';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const fetchGalleries = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchGalleryResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.gallery}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useGalleries = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchGalleryResponse, Error>({
    queryKey: ['gellery', 'list', page, filters, refreshKey],
    queryFn: () => fetchGalleries(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const fetchVideos = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchVideoResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.videos}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useVideos = (page: number, filters: Filters = {}, refreshKey: number) => {
  return useQuery<FetchVideoResponse, Error>({
    queryKey: ['video', 'list', page, filters, refreshKey],
    queryFn: () => fetchVideos(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const deletePost = async (postId: string) => {
  if (!endpoints.post) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(endpoints.video(postId), 'DELETE');
  return response;
};

const useDeleteVideo = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (postId: string) => {
      return deletePost(postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['video', 'list'] });
      handleSuccess(response, 'Xóa video thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const CreatePost = async (newPost: AddVideoDTO) => {
  const response = await handleAPI(`${endpoints.videos}`, 'POST', newPost);
  return response;
};

const useCreateVideo = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newPost: AddVideoDTO) => {
      return CreatePost(newPost);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['video'] });
      handleSuccess(response, 'Thêm video thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export { useCreateVideo, useDeleteVideo, useGalleries, useVideos };
