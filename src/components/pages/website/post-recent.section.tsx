import { PostList } from '@/src/libs/response/postLib';
import { PostResponse } from '@/src/types';
import Link from 'next/link';
import { useMemo } from 'react';
import SectionTitle from '../../design/title.design';
import { NotiPostError, NotiPostNull } from '../../loading';

const RecentSkeleton = () => (
  <ul className="space-y-4">
    {Array.from({ length: 5 }).map((_, i) => (
      <li key={i} className="h-5 bg-gray-200 animate-pulse rounded" />
    ))}
  </ul>
);

export const PostRecentSection = ({
  href,
  title,
  category,
  type,
}: {
  href: string;
  category?: string;
  type: string;
  title?: string;
}) => {
  const filter = useMemo(
    () => ({ type, category_id: category }),
    [type, category]
  );

  const { posts, isLoading, isError } = PostList(1, filter, 0);

  return (
    <div>
      <div className="mb-4">
        <SectionTitle name={title || 'Bài Viết Liên Quan'} />
      </div>

      {isLoading ? (
        <RecentSkeleton />
      ) : isError ? (
        <NotiPostError />
      ) : posts.length === 0 ? (
        <NotiPostNull />
      ) : (
        <ul>
          {posts.slice(0, 5).map((post: PostResponse, index: number) => {
            if (!post?.slug) return null;
            return (
              <li key={index} className="mb-4 space-y-6">
                <Link href={`${href}/${post.slug}`}>
                  <p className="text-16 border-b-2 pb-2 text-gray-700 transform transition-transform duration-300 hover:text-main hover:font-bold">
                    {post.title}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
