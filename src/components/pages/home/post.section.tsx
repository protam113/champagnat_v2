'use client';

import { PostList } from '@/src/libs/response/postLib';
import { formatSmartDate } from '@/src/utils/helpers/formatTime.helper';
import { useMemo } from 'react';
import { PostCardProb } from '../../cards/post.card';
import { NotiPostError, NotiPostNull } from '../../loading';
import SkeletonCard from '../../loading/skeleton.loading';

const PostsSecion = ({ type, href }: { type: string; href: string }) => {
  // Lấy danh sách tin tức từ API
  const filters = {
    type: type,
    limit: 6,
    status: 'show',
  };
  const { posts, isLoading, isError, pagination } = PostList(1, filters, 0);
  const dataSource = useMemo(() => posts, [posts]);
  const skeletonCount = 6;

  if (isError) return <NotiPostError />;

  // Hiện NotiPostNull nếu không có data (sau khi loading xong hoặc posts rỗng)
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
              <PostCardProb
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
                category={news.category?.title || 'Chưa có '}
                image={news.media?.url || '/img/logo_default.png'}
                type={type}
                href={href}
              />
            ))}
      </div>
    </div>
  );
};

export default PostsSecion;
