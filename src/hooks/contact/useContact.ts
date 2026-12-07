import { endpoints, handleAPI } from '@/src/apis';
import { ERROR_MESSAGE, FetchContactsResponse, Filters } from '@/src/types';
import { ApproveContactDto, CreateContactDTO } from '@/src/types/dtos';
import { buildQueryParams } from '@/src/utils';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useErrorHandler } from '../use-error-handler';

const fetchContacts = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchContactsResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.contacts}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useContacts = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchContactsResponse, Error>({
    queryKey: ['contact', 'list', page, filters, refreshKey],
    queryFn: () => fetchContacts(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const CreateContact = async (newContact: CreateContactDTO) => {
  const response = await handleAPI(`${endpoints.contacts}`, 'POST', newContact);
  return response;
};

const useCreateContact = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newContact: CreateContactDTO) => {
      return CreateContact(newContact);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['contact'] });
      handleSuccess(response, 'Gửi thông tin liên hệ thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const deleteContact = async (postId: string) => {
  if (!endpoints.contact) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(endpoints.contact(postId), 'DELETE');
  return response;
};

const useDeleteContact = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (postId: string) => {
      return deleteContact(postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['contact', 'list'] });
      handleSuccess(response, 'Xóa bài viết thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const reviewContact = async (data: ApproveContactDto) => {
  if (!endpoints.contact_review) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(endpoints.contact_review, 'PATCH', data);
  return response; // Return full response, not response.data
};

const useReviewContact = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (data: ApproveContactDto) => {
      return reviewContact(data);
    },
    onSuccess: (response) => {
      console.log('[DEBUG] Review contact response:', response);
      queryClient.invalidateQueries({ queryKey: ['contact', 'list'] });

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
      console.error('[ERROR] Review contact error:', error);
      handleError(error);
    },
  });
};

export { useContacts, useCreateContact, useDeleteContact, useReviewContact };
