import { useMessageDetail, useMessages } from '@/src/hooks';
import { Filters } from '@/src/types/types/base/base.type';

export const MessageList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useMessages(
    currentPage,
    filters,
    refreshKey
  );

  const pagination = data?.pagination ?? {
    page: 1,
    total_page: 1,
    total: 0,
    limit: 10,
    page_size: 10,
  };

  const messages = data?.results ?? [];

  return {
    messages,
    isLoading,
    isError,
    pagination,
  };
};

export const MessageDetail = (slug: string, refreshKey: number) => {
  const { data, isLoading, isError } = useMessageDetail(slug, refreshKey);

  const post = data;

  return {
    post,
    isLoading,
    isError,
  };
};
