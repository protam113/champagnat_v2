'use client';

import { EventList } from '@/src/libs/response/eventLib';
import { formatSmartDate } from '@/src/utils/helpers/formatTime.helper';
import { useMemo } from 'react';
import { EventPostCardProb } from '../../cards/event.card';
import { NotiPostError, NotiPostNull } from '../../loading';
import SkeletonCard from '../../loading/skeleton.loading';

export const EventPostsSecion = () => {
  // Lấy danh sách tin tức từ API
  const filters = {
    limit: 6,
    status: 'show',
  };
  const { events, isLoading, isError, pagination } = EventList(1, filters, 0);
  const dataSource = useMemo(() => events, [events]);
  const skeletonCount = 6;

  if (isError) return <NotiPostError />;

  // Hiện NotiPostNull nếu không có data (sau khi loading xong hoặc events rỗng)
  if (!isLoading && (pagination.total === 0 || dataSource.length === 0)) {
    return <NotiPostNull />;
  }

  const latestPosts = dataSource?.slice(0, 6) || [];

  return (
    <div className="py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {isLoading
          ? Array(skeletonCount)
              .fill(0)
              .map((_, index) => <SkeletonCard key={index} />) // Hiển thị skeletons
          : latestPosts.map((news) => (
              <EventPostCardProb
                key={news.id}
                id={news.id}
                title={news.title}
                slug={news.slug}
                description={news.description}
                date={formatSmartDate(news.created_at)}
                author={
                  news.created_by?.first_name && news.created_by?.last_name
                    ? `${news.created_by.first_name} ${news.created_by.last_name}`.trim()
                    : news.created_by?.first_name ||
                      news.created_by?.last_name ||
                      'Unknown'
                }
                image={news.media?.url || '/img/logo_default.png'}
              />
            ))}
      </div>
    </div>
  );
};
