import { useWebsiteDetail } from '@/src/hooks';

export const WebsiteDetail = (slug: string, refreshKey: number) => {
  const { data, isLoading, isError } = useWebsiteDetail(slug, refreshKey);

  const website = data;

  return {
    website,
    isLoading,
    isError,
  };
};
