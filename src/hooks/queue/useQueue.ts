import { endpoints, handleAPI } from '@/src/apis';
import { ERROR_MESSAGE, FetchQueueListResponse, Filters } from '@/src/types';
import { QueueDTO } from '@/src/types/dtos/queue/dto';
import { buildQueryParams } from '@/src/utils';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useErrorHandler } from '../use-error-handler';

const fetchCommunities = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchQueueListResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.queues}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useQueues = (page: number, filters: Filters = {}, refreshKey: number) => {
  return useQuery<FetchQueueListResponse, Error>({
    queryKey: ['queue', 'list', page, filters, refreshKey],
    queryFn: () => fetchCommunities(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const deleteQueue = async (postId: string) => {
  if (!endpoints.queue) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(endpoints.queue(postId), 'DELETE');
  return response;
};

const useDeleteQueue = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (postId: string) => {
      return deleteQueue(postId);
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

const reviewQueue = async (queueId: string, data: QueueDTO) => {
  if (!endpoints.queue_review) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(
    endpoints.queue_review(queueId),
    'POST',
    data
  );
  return response; // Return full response, not response.data
};

const useReviewQueue = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async ({
      queueId,
      data,
    }: {
      queueId: string;
      data: QueueDTO;
    }) => {
      return reviewQueue(queueId, data);
    },
    onSuccess: (response) => {
      console.log('[DEBUG] Review queue response:', response);
      queryClient.invalidateQueries({ queryKey: ['queue', 'list'] });

      // Check if response has the expected BaseResponse structure
      if (
        response &&
        typeof response === 'object' &&
        'code' in response &&
        'success' in response
      ) {
        handleSuccess(response, 'Xác nhận thành công');
      } else {
        // If response doesn't have expected structure, show success anyway since HTTP was 200
        console.warn(
          '[WARNING] Response missing expected structure, showing success toast'
        );
        toast.success('Xác nhận thành công');
      }
    },
    onError: (error) => {
      console.error('[ERROR] Review queue error:', error);
      handleError(error);
    },
  });
};

export { useDeleteQueue, useQueues, useReviewQueue };
