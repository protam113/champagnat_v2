import { endpoints, handleAPI } from '@/src/apis';
import { UpdateAboutDTO } from '@/src/types/dtos/about/dto';
import { AboutResponse } from '@/src/types/responses/about/data.response';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const fetchAboutDetail = async (): Promise<AboutResponse> => {
  const response = await handleAPI(`${endpoints.about}`, 'GET');
  return response.data;
};

const useAbout = (refreshKey: number) => {
  return useQuery<AboutResponse, Error>({
    queryKey: ['about', refreshKey],
    queryFn: () => fetchAboutDetail(),
    enabled: true,
    staleTime: 60000,
  });
};

const UpdateAbout = async (updateAbout: UpdateAboutDTO) => {
  const response = await handleAPI(`${endpoints.about}`, 'PATCH', updateAbout);
  return response;
};

const useUpdateAbout = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (updateAbout: UpdateAboutDTO) => {
      return UpdateAbout(updateAbout);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['about'] });
      handleSuccess(response, 'Cập nhật thông tin thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export { useAbout, useUpdateAbout };
