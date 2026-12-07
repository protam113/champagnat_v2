import { endpoints, handleAPI } from '@/src/apis';
import { ERROR_MESSAGE } from '@/src/types';
import {
  CreateCategoryDTO,
  UpdateCategoryDTO,
} from '@/src/types/dtos/category/dto';
import { CategoryResponse } from '@/src/types/responses/category/data.response';
import { Filters } from '@/src/types/types/base/base.type';
import { FetchCategoriesResponse } from '@/src/types/types/category/category.type';
import { buildQueryParams } from '@/src/utils/helpers/query.helper';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

const fetchCategories = async (
  pageParam = 1,
  filters: Filters,
  pageSize?: number
): Promise<FetchCategoriesResponse> => {
  const queryString = buildQueryParams(filters, pageParam, pageSize);
  const response = await handleAPI(
    `${endpoints.categories}${queryString ? `?${queryString}` : ''}`,
    'GET'
  );
  return response.data;
};

const useCategories = (
  page: number,
  filters: Filters = {},
  refreshKey: number,
  pageSize?: number
) => {
  return useQuery<FetchCategoriesResponse, Error>({
    queryKey: ['category', 'list', page, filters, refreshKey, pageSize],
    queryFn: () => fetchCategories(page, filters, pageSize),
    enabled: page > 0,
    staleTime: 60000,
  });
};

const fetchCategoryDetail = async (slug: string): Promise<CategoryResponse> => {
  if (!endpoints.category_slug) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(`${endpoints.category_slug(slug)}`, 'GET');
  return response.data;
};

const useCategoryDetail = (slug: string, refreshKey: number) => {
  return useQuery<CategoryResponse, Error>({
    queryKey: ['category', 'detail', slug, refreshKey],
    queryFn: () => fetchCategoryDetail(slug),
    enabled: true,
    staleTime: 60000,
  });
};

const CreateCategory = async (newCate: CreateCategoryDTO) => {
  const response = await handleAPI(`${endpoints.categories}`, 'POST', newCate);
  return response;
};

const useCreateCategory = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newCate: CreateCategoryDTO) => {
      return CreateCategory(newCate);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['category'] });
      handleSuccess(response, 'Tạo danh mục thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const deleteCategory = async (categoryId: string) => {
  if (!endpoints.category) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(endpoints.category(categoryId), 'DELETE');
  return response;
};

const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (categoryId: string) => {
      return deleteCategory(categoryId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['category', 'list'] });
      handleSuccess(response, 'Xóa danh mục thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

const UpdateCategory = async (
  updateCate: UpdateCategoryDTO,
  cateId: string
) => {
  const response = await handleAPI(
    `${endpoints.category(cateId)}`,
    'PATCH',
    updateCate
  );
  return response;
};

const useUpdateCategory = (cateId: string) => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (updateCate: UpdateCategoryDTO) => {
      return UpdateCategory(updateCate, cateId);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['category'] });
      handleSuccess(response, 'Cập nhật danh mục thành công');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

export {
  useCategories,
  useCategoryDetail,
  useCreateCategory,
  useDeleteCategory,
  useUpdateCategory,
};
