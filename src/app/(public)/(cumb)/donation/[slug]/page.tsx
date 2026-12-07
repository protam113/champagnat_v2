'use client';

import { useParams } from 'next/navigation';

import { BackButton } from '@/src/components/button';
import Container from '@/src/components/design/container';
import { CustomImage } from '@/src/components/design/image.component';
import SectionTitle from '@/src/components/design/title.design';
import {
  LoadingSpin,
  NotiPostError,
  PostDetailSkeleton,
} from '@/src/components/loading';
import { RichTextContent } from '@/src/components/RichTextContent';
import { DonationDetail } from '@/src/libs/response/donationLib';
import { formatSmartDate } from '@/src/utils/helpers/formatTime.helper';
import { useState } from 'react';
import { BsFillShareFill } from 'react-icons/bs';
import { toast } from 'sonner';

const Page = () => {
  const { slug } = useParams();
  const postSlug = Array.isArray(slug) ? slug[0] : slug || '';
  const [refreshKey, setRefreshKey] = useState(0);
  const { post, isLoading, isError } = DonationDetail(postSlug, refreshKey);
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

  const handleShare = () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

    navigator.clipboard
      .writeText(shareUrl)
      .then(() => {
        toast.success('Link copied successfully!');
      })
      .catch((err) => {
        console.error('Failed to copy the URL: ', err);
        alert('Failed to copy the link.');
      });
  };

  return (
    <Container className="min-h-screen  p-6" width="md:max-w-8xl  max-w-8xl">
      <BackButton />

      <div className="grid grid-cols-12 mt-8 gap-8">
        {/* Bài viết chi tiết (bên trái) */}
        {isLoading ? (
          <PostDetailSkeleton />
        ) : (
          <div className="col-span-12 lg:col-span-8">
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
                  onClick={handleShare}
                  className="px-4 py-2 ml-4 bg-blue-500 text-white rounded-md shadow-md hover:bg-primary-500 transition"
                >
                  <BsFillShareFill />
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
        {/* Các bài viết gợi ý (bên phải) */}
        <div className="col-span-12 lg:col-span-4 p-6">
          <div>
            <div className="mb-4">
              <SectionTitle name="Bài Viết Liên Quan" />
            </div>
            {/* <ul>
              {relatedNews.slice(0, 5).map((relatedPost, index) => (
                <li key={index} className="mb-4">
                  <Link href={`/news/${relatedPost.id}`}>
                    <p className="text-16 border-b-2 pb-2 text-gray-700 transform transition-transform duration-300 hover:text-gray-500">
                      {relatedPost.title}
                    </p>
                  </Link>
                </li>
              ))}
            </ul> */}
          </div>

          {/* <div className="pt-10">
            <div className="mb-4">
              <Tittle name="Tất Cả Bài Viết" />
            </div>
            <ul>
              {news.slice(0, 10).map((allPost, index) => (
                <li key={index} className="mb-4">
                  <Link href={`/news/${allPost.id}`}>
                    <p className="text-16 border-b-2 pb-2 text-gray-700 transform transition-transform duration-300 hover:text-gray-500">
                      {allPost.title}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}
        </div>
      </div>

      {/* <Comment postId={post.id} model="news" />
      <BlogCommentsSection postId={post.id} PostModel="news" /> */}
    </Container>
  );
};

export default Page;
