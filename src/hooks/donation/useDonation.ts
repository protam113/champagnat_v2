import { endpoints, handleAPI } from '@/src/apis';
import { ERROR_MESSAGE } from '@/src/types';
import {
  CreateDonationDTO,
  UpdateDonationDTO,
} from '@/src/types/dtos/donation/dto';
import { DonationDetailResponse } from '@/src/types/responses/donation/data.response';
import { Filters } from '@/src/types/types/base/base.type';
import { FetchDonationsResponse } from '@/src/types/types/donation/donation.type';
import { buildQueryParams } from '@/src/utils/helpers/query.helper';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const CreateDonation = async (newDonation: CreateDonationDTO) => {
  const response = await handleAPI(
    `${endpoints.donations}`,
    'POST',
    newDonation
  );
  return response;
};

const useCreateDonation = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newDonation: CreateDonationDTO) => {
      return CreateDonation(newDonation);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['donation'] });
      handleSuccess(response, 'Tạo quyên góp thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const fetchDonations = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchDonationsResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.donations}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useDonations = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchDonationsResponse, Error>({
    queryKey: ['donation', 'list', page, filters, refreshKey],
    queryFn: () => fetchDonations(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const fetchDonationDetail = async (
  slug: string
): Promise<DonationDetailResponse> => {
  if (!endpoints.donation_slug) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(`${endpoints.donation_slug(slug)}`, 'GET');
  return response.data;
};

const useDonationDetail = (slug: string, refreshKey: number) => {
  return useQuery<DonationDetailResponse, Error>({
    queryKey: ['donation', 'detail', slug, refreshKey],
    queryFn: () => fetchDonationDetail(slug),
    enabled: true,
    staleTime: 60000,
  });
};

const deletePost = async (postId: string) => {
  if (!endpoints.donation) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(endpoints.donation(postId), 'DELETE');
  return response;
};

const useDeleteDonation = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (postId: string) => {
      return deletePost(postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['donation', 'list'] });
      handleSuccess(response, 'Xóa quyên góp thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const UpdatePost = async (updatePost: UpdateDonationDTO, postId: string) => {
  const response = await handleAPI(
    `${endpoints.donation(postId)}`,
    'PATCH',
    updatePost
  );
  return response;
};

const useUpdateDonation = (postId: string) => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (updatePost: UpdateDonationDTO) => {
      return UpdatePost(updatePost, postId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['donation'] });
      handleSuccess(response, 'Cập nhật quyên góp thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export {
  useCreateDonation,
  useDeleteDonation,
  useDonationDetail,
  useDonations,
  useUpdateDonation,
};
