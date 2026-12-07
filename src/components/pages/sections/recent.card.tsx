'use client';

import { PostList } from '@/src/libs/response/postLib';
import { formatSmartDate } from '@/src/utils/helpers/formatTime.helper';
import { Spline } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import Container from '../../design/container';
import { CustomImage } from '../../design/image.component';
import SectionTitle from '../../design/title.design';
import { NotiPostNull } from '../../loading';

const RecentPosts = ({ type, href }: { type: string; href: string }) => {
  const [currentPage] = useState(1);
  const [refreshKey] = useState(0);

  const filters = {
    type: type,
    page: currentPage,
    limit: 4,
    status: 'show',
  };
  const { posts, isLoading, isError } = PostList(
    currentPage,
    filters,
    refreshKey
  );
  const dataSource = useMemo(() => posts, [posts]);

  const latestPost = dataSource[0];
  const otherPosts = dataSource.slice(1, 4);

  // Kiểm tra dữ liệu
  if (isLoading) return <Spline className="text-white" />;
  if (isError) return null;

  if (posts.length === 0) {
    return (
      <Container>
        <NotiPostNull />
      </Container>
    );
  }

  return (
    <main className="pb-20">
      <Container>
        <SectionTitle name="BÀI VIẾT GẦN ĐÂY" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {/* Bài viết nổi bật bên trái */}
          <Link
            href={`/${href}/${latestPost.slug}`}
            className="cursor-pointer lg:col-span-2 rounded-lg shadow-lg overflow-hidden bg-white hover:text-amber-500 "
          >
            <div className="h-full flex flex-col">
              {/* Hình ảnh bài viết nổi bật */}
              <div className="relative w-full h-60 overflow-hidden group">
                {latestPost?.media?.id && (
                  <CustomImage
                    src={latestPost?.media?.url || '/img/logo_default.png'}
                    alt={latestPost.title || 'No Title'}
                    fill
                    objectFit="cover"
                    className="rounded-t-lg transform transition-transform duration-300 group-hover:scale-110"
                  />
                )}
              </div>

              {/* Nội dung bài viết nổi bật */}
              <div className="p-6 flex-1 flex flex-col ">
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="text-xs bg-primary-800 text-white rounded-full px-2 py-1">
                    {latestPost.category.title}
                  </span>
                </div>
                <p className="text-gray-500 text-sm">
                  {latestPost.created_by.first_name}{' '}
                  {latestPost.created_by.last_name}• •{' '}
                  {formatSmartDate(latestPost.created_at)}
                </p>
                <h3 className="text-2xl font-bold my-2">{latestPost.title}</h3>
                <p className="text-gray-700 text-sm grow line-clamp-4">
                  {latestPost.content}
                </p>
              </div>
            </div>
          </Link>

          {/* Các bài viết khác bên phải */}
          <div className="cursor-pointer flex flex-col space-y-4">
            {otherPosts.slice(0, 3).map((post, index) => (
              <Link
                key={index}
                href={`/${href}/${post.slug}`}
                className="flex rounded-lg shadow-lg overflow-hidden bg-white h-auto hover:shadow-2xl hover:scale-105 hover:text-yellow-500 transform transition-all duration-300"
              >
                <div className="relative w-1/3 h-40 md:h-48 lg:h-40">
                  {post?.media?.id && (
                    <CustomImage
                      src={post?.media?.url || '/img/logo_default.png'}
                      alt={post.title}
                      fill
                      objectFit="cover"
                      className="rounded-l-lg"
                    />
                  )}
                </div>
                <div className="p-4 flex-1">
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className="text-12 bg-primary-800 text-white rounded-full px-2 py-1">
                      {post.category.title || 'null'}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm">
                    {post.created_by.first_name} {post.created_by.last_name}•{' '}
                    {formatSmartDate(post.created_at)}
                  </p>
                  <h2 className="text-14 font-semibold">{post.title}</h2>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </main>
  );
};

export default RecentPosts;
