import {
  useCommmuinityDetail,
  useCommunities,
  useCommunityMember,
  useCommunityPositions,
} from '@/src/hooks';
import { Filters } from '@/src/types/types/base/base.type';

export const CommunityList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useCommunities(
    currentPage,
    filters,
    refreshKey
  );

  const pagination = data?.pagination ?? {
    page: 1,
    total_page: 1,
    total: 0,
  };

  const communities = data?.results ?? [];

  return {
    communities,
    isLoading,
    isError,
    pagination,
  };
};

export const PositionList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useCommunityPositions(
    currentPage,
    filters,
    refreshKey
  );

  const pagination = data?.pagination ?? {
    page: 1,
    total_page: 1,
    total: 0,
  };

  const positions = data?.results ?? [];

  return {
    positions,
    isLoading,
    isError,
    pagination,
  };
};

export const CommunityDetail = (id: string, refreshKey: number) => {
  const { data, isLoading, isError } = useCommmuinityDetail(id, refreshKey);

  const post = data;

  return {
    post,
    isLoading,
    isError,
  };
};

export const MemberList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useCommunityMember(
    currentPage,
    filters,
    refreshKey
  );

  const pagination = data?.pagination ?? {
    page: 1,
    total_page: 1,
    total: 0,
  };

  const members = data?.results ?? [];

  return {
    members,
    isLoading,
    isError,
    pagination,
  };
};
