import { useContacts } from '@/src/hooks/contact/useContact';
import type { Filters } from '@/src/types';

export const ContactList = (
  currentPage: number,
  filters: Filters,
  refreshKey: number
) => {
  const { data, isLoading, isError } = useContacts(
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

  const contacts = data?.results ?? [];

  return {
    contacts,
    isLoading,
    isError,
    pagination,
  };
};
