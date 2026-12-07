import { usePostDetail, usePosts } from '@/src/hooks';
import type { Filters } from '@/src/types';

export const PostList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = usePosts(
    currentPage,
    filters,
    refreshKey
  );

  const pagination = data?.pagination ?? {
    page: 1,
    total_page: 1,
    total: 0,
  };

  const posts = data?.results ?? [];

  return {
    posts,
    isLoading,
    isError,
    pagination,
  };
};

export const PostDetail = (slug: string, refreshKey: number) => {
  const { data, isLoading, isError } = usePostDetail(slug, refreshKey);

  const post = data;

  return {
    post,
    isLoading,
    isError,
  };
};
