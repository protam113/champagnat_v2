'use client';

import { useParams, useRouter } from 'next/navigation';

import { Icons } from '@/src/assets/icons';
import { BackButton } from '@/src/components/button';
import Container from '@/src/components/design/container';
import { CustomImage } from '@/src/components/design/image.component';
import {
  LoadingSpin,
  NotiPostError,
  PostDetailSkeleton,
} from '@/src/components/loading';
import { RichTextContent } from '@/src/components/RichTextContent';
import { PostDetail } from '@/src/libs/response/postLib';
import { formatSmartDate } from '@/src/utils/helpers/formatTime.helper';
import { useState } from 'react';

const Page = () => {
  const { slug } = useParams();

  const router = useRouter();

  const postSlug = Array.isArray(slug) ? slug[0] : slug || '';
  const [refreshKey, setRefreshKey] = useState(0);
  const { post, isLoading, isError } = PostDetail(postSlug, refreshKey);
  //   const { queueData: news } = NewsList(1, '', 0);

  //   const relatedNews = news.filter((relatedPost) => {
  //     return (
  //       relatedPost.id !== post?.id &&
  //       relatedPost.categories.some((relatedCategory) =>
  //         post?.categories.some((category) => category.id === relatedCategory.id),
  //       )
  //     );
  //   });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpin className="text-main" />
      </div>
    );
  }

  if (isError) {
    return <NotiPostError />;
  }

  if (!post) {
    return <p className="text-gray-500">Không tìm thấy bài viết nào.</p>;
  }

  return (
    <Container
      className="min-h-screen bg-white rounded-lg p-6"
      width="md:max-w-8xl  max-w-8xl"
    >
      {' '}
      <BackButton />
      <div className="space-y-4 p-4">
        {/* Bài viết chi tiết (bên trái) */}
        {isLoading ? (
          <PostDetailSkeleton />
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col gap-7">
              <h1 className="text-xl lg:text-5xl md:text-4xl font-semibold text-center">
                {post.title}
              </h1>

              <div className="flex items-center justify-center text-gray-500 text-sm">
                <p className="mr-4">
                  {post.created_by.first_name} {post.created_by.last_name}
                </p>
                <span className="text-blue-800 mr-4 text-16">
                  {/* {post.category.title || 'Looix'} */}
                </span>
                <span>{formatSmartDate(post.created_at)}</span>
                <button
                  onClick={() =>
                    router.push(`/portal/document/${post.slug}/update`)
                  }
                  className="px-4 py-2  ml-4 flex bg-blue-500 text-white rounded-md shadow-md hover:bg-primary-500 transition"
                >
                  <Icons.PencilIcon size={16} className="mr-2" />
                  Chỉnh Sửa
                </button>
              </div>

              <div className="text-center mt-2 text-16">
                <p>{post.content}</p>
              </div>

              {/* Image */}
              {post.media?.url && (
                <div className="mt-8 w-full max-w-3xl mx-auto">
                  <CustomImage
                    src={post.media?.url || '/img/logo_default.png'}
                    alt={post.title}
                    className="rounded-2xl object-cover"
                    width={800}
                    height={450}
                  />
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex flex-col gap-8 mt-12">
              <RichTextContent
                html={post.description}
                className="prose rich-text-content prose-sm max-w-none"
              />
            </div>
          </div>
        )}
      </div>
      {/* <Comment postId={post.id} model="news" />
      <BlogCommentsSection postId={post.id} PostModel="news" /> */}
    </Container>
  );
};

export default Page;
