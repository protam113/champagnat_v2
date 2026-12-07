'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui/select';
import { ScheduleList } from '@/src/libs/response/scheduleLib';
import { getDateRange, getFeastColor } from '@/src/utils';
import React, { useCallback, useMemo, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { LoadingSpin, NotiPostError } from '../../loading';

const ITEMS_PER_PAGE = 30;

const CatholicCalendarTable: React.FC = () => {
  const [year, setYear] = useState<string>(new Date().getFullYear().toString());
  const [month, setMonth] = useState<string>(
    (new Date().getMonth() + 1).toString()
  );
  const [visibleItems, setVisibleItems] = useState(ITEMS_PER_PAGE);
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: false,
  });

  const currentDate = useMemo(() => new Date(), []);

  // Memoize date range calculation
  const dateRange = useMemo(() => getDateRange(year, month), [year, month]);

  const { schedules, isLoading, isError } = ScheduleList(year, month, 0);

  // Memoize feast filtering function
  const getFeastsByDate = useCallback(
    (date: Date) => {
      if (!schedules || !Array.isArray(schedules)) return [];
      const day = date.getDate();
      const monthNum = date.getMonth() + 1;
      const yearNum = date.getFullYear();

      return schedules.filter(
        (item) =>
          Number(item.day) === day &&
          Number(item.month) === monthNum &&
          Number(item.year) === yearNum
      );
    },
    [schedules]
  );

  // Implement infinite scrolling
  React.useEffect(() => {
    if (inView && visibleItems < dateRange.length) {
      setVisibleItems((prev) =>
        Math.min(prev + ITEMS_PER_PAGE, dateRange.length)
      );
    }
  }, [inView, visibleItems, dateRange.length]);

  // Generate year options (current year ± 10 years)
  const yearOptions = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return Array.from({ length: 21 }, (_, i) => currentYear - 10 + i);
  }, []);

  if (isLoading) {
    return (
      <div className="text-center mt-5">
        <LoadingSpin className="text-main" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center mt-5">
        <NotiPostError />
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex gap-4 mb-4 items-center">
        <Select value={year} onValueChange={setYear}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Chọn năm" />
          </SelectTrigger>
          <SelectContent>
            {yearOptions.map((y) => (
              <SelectItem key={y} value={y.toString()}>
                Năm {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={month} onValueChange={setMonth}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Chọn tháng" />
          </SelectTrigger>
          <SelectContent>
            {Array.from({ length: 12 }, (_, i) => (
              <SelectItem key={i + 1} value={(i + 1).toString()}>
                Tháng {i + 1}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="max-h-[750px] overflow-y-auto p-2 border border-gray-200 rounded-md calendar-container">
        {dateRange.slice(0, visibleItems).map((date, index) => {
          const feasts = getFeastsByDate(date);
          const isToday = date.toDateString() === currentDate.toDateString();

          return (
            <div key={date.toISOString()} className="mb-4">
              <div
                className={`text-base p-2 rounded ${
                  isToday ? 'bg-blue-50 border border-blue-400' : ''
                }`}
              >
                <strong>
                  {date.toLocaleDateString('vi-VN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </strong>
              </div>
              <ul className="events mt-2 space-y-1">
                {feasts.length > 0 ? (
                  feasts.map((feast) => (
                    <li
                      key={feast.id}
                      className="cursor-pointer text-base flex items-center gap-2 hover:bg-gray-50 p-1 rounded"
                    >
                      <span
                        className={`inline-block w-2 h-2 rounded-full ${getFeastColor(feast)}`}
                      />
                      <span>{feast.feast_name}</span>
                    </li>
                  ))
                ) : (
                  <li className="text-gray-500 italic">Không có lễ</li>
                )}
              </ul>
              {index < visibleItems - 1 && <hr className="mt-4" />}
            </div>
          );
        })}
        <div ref={ref} className="h-5" />
      </div>
    </div>
  );
};

export default CatholicCalendarTable;
