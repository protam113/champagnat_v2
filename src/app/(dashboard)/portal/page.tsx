'use client';

import { PushButton } from '@/src/components/button';
import { WelcomeCard } from '@/src/components/cards';
import SectionTitle from '@/src/components/design/title.design';
import AuthPostSections from '@/src/components/pages/sections/auth-post.section';
import CatholicCalendarTable from '@/src/components/pages/sections/calendar.section';
import { TypeSelect } from '@/src/components/selects';
import { QueueListTable } from '@/src/components/tables';
import { QueueList } from '@/src/libs';
import { useAuthStore } from '@/src/store';
import React, { useState } from 'react';

const Home: React.FC = () => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedType, setSelectedType] = useState('blog');

  const { userInfo } = useAuthStore() || {};
  const filters = {
    limit: 10,
  };

  const { queues, isLoading, isError } = QueueList(1, filters, refreshKey);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const handleTypeChange = (value: string) => {
    setSelectedType(value);
  };

  // Map type to href
  const getHrefFromType = (type: string) => {
    const typeMap: Record<string, string> = {
      mission: 'portal/mission',
      document: 'portal/document',
      blog: 'portal/blog',
      news: 'portal/news',
    };
    return typeMap[type] || 'portal/blog';
  };

  return (
    <div className="p-4">
      <div className="">
        <WelcomeCard />
      </div>
      <div className="flex flex-col lg:flex-row py-4 gap-2">
        <div className="flex-1 lg:flex-1">
          <div className="mb-4 flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-700">
              Loại bài viết:
            </span>
            <TypeSelect
              selectedType={selectedType}
              handleTypeChange={handleTypeChange}
            />
          </div>
          <AuthPostSections
            type={selectedType}
            href={getHrefFromType(selectedType)}
          />
        </div>
        <div className="max-w-4xl mx-auto py-2 px-2 sm:py-2 sm:px-6">
          <div className="mb-6">
            <SectionTitle name="Lịch Công Giáo" />
          </div>
          <CatholicCalendarTable />
        </div>
      </div>
      {userInfo?.role === 'admin' ? (
        <div className="w-full">
          <PushButton label="Hàng Đợi" href="/portal/queue" />
          <div className="mt-8">
            <QueueListTable
              queues={queues}
              isLoading={isLoading}
              isError={isError}
              refreshKey={handleRefresh}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Home;
