'use client';

import { MessageList } from '@/src/libs/response/messageLib';
import { formatSmartDate } from '@/src/utils/helpers/formatTime.helper';
import { useMemo } from 'react';
import { MessagePostCardProb } from '../../cards/message.card';
import { NotiPostError, NotiPostNull } from '../../loading';
import SkeletonCard from '../../loading/skeleton.loading';

const MessagePostsSecion = () => {
  // Lấy danh sách tin tức từ API
  const filters = {
    limit: 6,
    status: 'show',
  };
  const { messages, isLoading, isError, pagination } = MessageList(
    1,
    filters,
    0
  );
  const dataSource = useMemo(() => messages, [messages]);
  const skeletonCount = 6;

  if (isError) return <NotiPostError />;

  // Hiện NotiPostNull nếu không có data (sau khi loading xong hoặc messages rỗng)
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
              <MessagePostCardProb
                key={news.id}
                id={news.id}
                title={news.title}
                slug={news.slug}
                content={news.content}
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

export default MessagePostsSecion;
