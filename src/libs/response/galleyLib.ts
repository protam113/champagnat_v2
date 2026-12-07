import { useGalleries, useVideos } from '@/src/hooks';
import { Filters } from '@/src/types/types/base/base.type';

export const GalleryList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useGalleries(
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

  const galleries = data?.results ?? [];

  return {
    galleries,
    isLoading,
    isError,
    pagination,
  };
};

export const VideoList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useVideos(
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

  const videos = data?.results ?? [];

  return {
    videos,
    isLoading,
    isError,
    pagination,
  };
};
