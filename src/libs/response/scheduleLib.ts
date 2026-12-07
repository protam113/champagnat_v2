import { useSchedules } from '@/src/hooks';
import type { Filters } from '@/src/types';

export const ScheduleList = (
  year: string,
  month: string,
  refreshKey: number
) => {
  const filters: Filters = {
    year,
    month,
  };

  const { data, isLoading, isError } = useSchedules(1, filters, refreshKey);

  const scheduleFilters = data?.filters ?? {
    day: '1',
    month: '1',
    year: new Date().getFullYear().toString(),
  };

  const schedules = data?.results ?? [];

  return {
    schedules,
    isLoading,
    isError,
    filters: scheduleFilters,
  };
};
