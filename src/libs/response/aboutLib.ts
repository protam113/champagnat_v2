import { useAbout } from '@/src/hooks';

export const AboutDetail = (refreshKey: number) => {
  const { data, isLoading, isError } = useAbout(refreshKey);

  const about = data;

  return {
    about,
    isLoading,
    isError,
  };
};
