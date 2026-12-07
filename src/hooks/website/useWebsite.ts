import { endpoints, handleAPI } from '@/src/apis';
import { ERROR_MESSAGE, WebsiteResponse } from '@/src/types';
import { UpdateWebsiteDTO } from '@/src/types/dtos/about/dto';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const fetchPostDetail = async (slug: string): Promise<WebsiteResponse> => {
  if (!endpoints.post_slug) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(`${endpoints.website_slug(slug)}`, 'GET');
  return response.data;
};

const useWebsiteDetail = (slug: string, refreshKey: number) => {
  return useQuery<WebsiteResponse, Error>({
    queryKey: ['website', 'detail', slug, refreshKey],
    queryFn: () => fetchPostDetail(slug),
    enabled: true,
    staleTime: 60000,
  });
};

const UpdatePost = async (updatePost: UpdateWebsiteDTO, postId: string) => {
  const response = await handleAPI(
    `${endpoints.website(postId)}`,
    'PUT',
    updatePost
  );
  return response;
};

const useUpdateWebsite = (postId: string) => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (updatePost: UpdateWebsiteDTO) => {
      return UpdatePost(updatePost, postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['website'] });
      handleSuccess(response, 'Cập nhật website thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export { useUpdateWebsite, useWebsiteDetail };
