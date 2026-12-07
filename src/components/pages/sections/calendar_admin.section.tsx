'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui/select';
import { ScheduleList } from '@/src/libs/response/scheduleLib';
import { getFeastColor } from '@/src/utils';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { AuthPushButton } from '../../button';
import FeastDetailCard from '../../cards/feast_detail.card';
import { CreateScheduleDialog } from '../../forms/schedule.form';
import { LoadingSpin, NotiPostError } from '../../loading';

const WEEKDAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

const CalendarGrid: React.FC = () => {
  const [year, setYear] = useState<string>(new Date().getFullYear().toString());
  const [month, setMonth] = useState<string>(
    (new Date().getMonth() + 1).toString()
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showFeastDetail, setShowFeastDetail] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const { schedules, isLoading, isError } = ScheduleList(
    year,
    month,
    refreshKey
  );

  // Generate calendar grid
  const calendarDays = useMemo(() => {
    const firstDay = new Date(parseInt(year), parseInt(month) - 1, 1);
    const lastDay = new Date(parseInt(year), parseInt(month), 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];

    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days in month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(parseInt(year), parseInt(month) - 1, day));
    }

    return days;
  }, [year, month]);

  // Get feasts for a specific date
  const getFeastsByDate = (date: Date) => {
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
  };

  // Navigation handlers
  const handlePrevMonth = () => {
    const newMonth = parseInt(month) - 1;
    if (newMonth < 1) {
      setMonth('12');
      setYear((parseInt(year) - 1).toString());
    } else {
      setMonth(newMonth.toString());
    }
  };

  const handleNextMonth = () => {
    const newMonth = parseInt(month) + 1;
    if (newMonth > 12) {
      setMonth('1');
      setYear((parseInt(year) + 1).toString());
    } else {
      setMonth(newMonth.toString());
    }
  };

  const handleToday = () => {
    const today = new Date();
    setYear(today.getFullYear().toString());
    setMonth((today.getMonth() + 1).toString());
  };

  // Year options
  const yearOptions = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return Array.from({ length: 21 }, (_, i) => currentYear - 10 + i);
  }, []);

  const currentDate = new Date();
  const isToday = (date: Date) => {
    return (
      date.getDate() === currentDate.getDate() &&
      date.getMonth() === currentDate.getMonth() &&
      date.getFullYear() === currentDate.getFullYear()
    );
  };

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
    <>
      <div className="w-full">
        {/* Header Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-3 items-center">
            <button
              onClick={handlePrevMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={handleToday}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
            >
              Hôm nay
            </button>
          </div>

          <div className="flex gap-3 items-center">
            <AuthPushButton
              onClick={() => setIsCreateDialogOpen(!isCreateDialogOpen)}
              label="Thêm Lễ"
            />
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
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 bg-gray-50">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="p-3 text-center font-semibold text-gray-700 border-r border-b border-gray-200 last:border-r-0"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7">
            {calendarDays.map((date, index) => {
              if (!date) {
                return (
                  <div
                    key={`empty-${index}`}
                    className="min-h-[120px] bg-gray-50 border-r border-b border-gray-200 last:border-r-0"
                  />
                );
              }

              const feasts = getFeastsByDate(date);
              const today = isToday(date);

              return (
                <div
                  key={date.toISOString()}
                  onClick={() => {
                    setSelectedDate(date);
                    setShowFeastDetail(true);
                  }}
                  className={`min-h-[120px] border-r border-b border-gray-200 last:border-r-0 p-2 hover:bg-gray-50 transition-colors cursor-pointer ${
                    today ? 'bg-blue-50' : 'bg-white'
                  }`}
                >
                  {/* Date Number */}
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-sm font-semibold ${
                        today
                          ? 'bg-blue-500 text-white w-7 h-7 rounded-full flex items-center justify-center'
                          : 'text-gray-700'
                      }`}
                    >
                      {date.getDate()}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedDate(date);
                      }}
                      className="p-1 hover:bg-gray-200 rounded transition-colors"
                      title="Thêm lễ"
                    >
                      <Plus className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>

                  {/* Feasts List */}
                  <div className="space-y-1">
                    {feasts.slice(0, 3).map((feast) => (
                      <div
                        key={feast.id}
                        className={`text-xs p-1.5 rounded hover:opacity-80 transition-opacity ${getFeastColor(feast)} text-white truncate`}
                        title={feast.feast_name}
                      >
                        {feast.feast_name}
                      </div>
                    ))}
                    {feasts.length > 3 && (
                      <div className="text-xs text-gray-500 pl-1.5">
                        +{feasts.length - 3} lễ khác
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded bg-red-500" />
            <span>Lễ trọng</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded bg-yellow-500" />
            <span>Lễ kính</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded bg-blue-500" />
            <span>Lễ nhớ</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded bg-gray-500" />
            <span>Lễ nhớ tùy ý</span>
          </div>
        </div>

        {/* Feast Detail Popup */}
        {showFeastDetail && selectedDate && (
          <FeastDetailCard
            date={selectedDate}
            feasts={getFeastsByDate(selectedDate)}
            onClose={() => {
              setShowFeastDetail(false);
              setSelectedDate(null);
              setRefreshKey((prev) => prev + 1);
            }}
            onDelete={() => {
              setRefreshKey((prev) => prev + 1);
            }}
          />
        )}
      </div>
      <CreateScheduleDialog
        open={isCreateDialogOpen}
        onOpenChange={(open) => {
          setIsCreateDialogOpen(open);
          if (!open) {
            // Refresh calendar when dialog closes
            setRefreshKey((prev) => prev + 1);
          }
        }}
      />
    </>
  );
};

export default CalendarGrid;
