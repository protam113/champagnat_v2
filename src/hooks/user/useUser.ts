import { endpoints, handleAPI } from '@/src/apis';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { ERROR_MESSAGE, UserResponse } from '@/src/types';
import { ActiveUserDto, UpdateAvatarDTO } from '@/src/types/dtos/auth/dto';
import { CreateManagerData } from '@/src/types/types/auth/auth.type';
import { Filters } from '@/src/types/types/base/base.type';
import { FetchUserListResponse } from '@/src/types/types/user/user.type';
import { buildQueryParams } from '../../utils';
import { useErrorHandler } from '../use-error-handler';

const fetchUserList = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchUserListResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.users}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useUserList = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchUserListResponse, Error>({
    queryKey: ['user', 'list', page, filters, refreshKey],
    queryFn: () => fetchUserList(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const createManager = async (
  registerDto: CreateManagerData
): Promise<UserResponse> => {
  const response = await handleAPI(`${endpoints.manager}`, 'POST', registerDto);
  return response.data;
};

const useCreateManager = () => {
  const queryClient = useQueryClient();
  const { handleError } = useErrorHandler();

  return useMutation<UserResponse, Error, CreateManagerData>({
    mutationFn: async (registerDto: CreateManagerData) => {
      return createManager(registerDto);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['user', 'list'],
      });
      // Success handled by backend response
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const fetchInactiveUserList = async (
  pageParam = 1,
  filters: Filters
): Promise<FetchUserListResponse> => {
  const queryString = buildQueryParams(filters, pageParam);
  const response = await handleAPI(
    `${endpoints.users_inactive}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useInactiveUserList = (
  page: number,
  filters: Filters = {},
  refreshKey: number
) => {
  return useQuery<FetchUserListResponse, Error>({
    queryKey: ['inactive', 'user', 'list', page, filters, refreshKey],
    queryFn: () => fetchInactiveUserList(page, filters),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const activeUser = async (activeUsers: ActiveUserDto) => {
  const response = await handleAPI(
    `${endpoints.users_activate}`,
    'POST',
    activeUsers
  );
  return response;
};

const useActiveUser = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (activeUsers: ActiveUserDto) => {
      return activeUser(activeUsers);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      handleSuccess(response, 'Kích hoạt người dùng thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const promoteManager = async (userId: string) => {
  if (!endpoints.promote_manager) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(
    `${endpoints.promote_manager(userId)}`,
    'PUT'
  );
  return response.data;
};

const usePromoteManager = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (userId: string) => {
      return promoteManager(userId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      handleSuccess(response, 'Thăng cấp quản lý thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const demoteManager = async (userId: string) => {
  if (!endpoints.demote_manager) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(
    `${endpoints.demote_manager(userId)}`,
    'PUT'
  );
  return response.data;
};

const useDemoteManager = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (userId: string) => {
      return demoteManager(userId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      handleSuccess(response, 'Hạ cấp quản lý thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const UpdateAvartar = async (updateAvatar: UpdateAvatarDTO) => {
  const response = await handleAPI(
    `${endpoints.update_avatar}`,
    'PUT',
    updateAvatar
  );
  return response.data;
};

const useUpdateAvatar = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (updateAvatar: UpdateAvatarDTO) => {
      return UpdateAvartar(updateAvatar);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      handleSuccess(response, 'Cập nhật ảnh đại diện thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const deleteUser = async (userId: string) => {
  if (!endpoints.delete_user) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(
    `${endpoints.delete_user(userId)}`,
    'DELETE'
  );
  return response;
};

const useDeleteUser = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (userId: string) => {
      return deleteUser(userId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      handleSuccess(response, 'Xóa người dùng thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export {
  useActiveUser,
  useCreateManager,
  useDeleteUser,
  useDemoteManager,
  useInactiveUserList,
  usePromoteManager,
  useUpdateAvatar,
  useUserList,
};
