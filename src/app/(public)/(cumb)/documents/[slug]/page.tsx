'use client';

import { useParams } from 'next/navigation';

import { BackButton } from '@/src/components/button';
import Container from '@/src/components/design/container';
import { CustomImage } from '@/src/components/design/image.component';
import SectionTitle from '@/src/components/design/title.design';
import Contact from '@/src/components/forms/contact.form';
import {
  LoadingSpin,
  NotiPostError,
  PostDetailSkeleton,
} from '@/src/components/loading';
import Comment from '@/src/components/pages/comment/Comment';
import BlogCommentsSection from '@/src/components/pages/comment/CommentsSection';
import { PostRecentSection } from '@/src/components/pages/website/post-recent.section';
import { RichTextContent } from '@/src/components/RichTextContent';
import { PostDetail } from '@/src/libs/response/postLib';
import { formatSmartDate } from '@/src/utils/helpers/formatTime.helper';
import { useState } from 'react';
import { BsFillShareFill } from 'react-icons/bs';
import { toast } from 'sonner';

const Page = () => {
  const { slug } = useParams();
  const postSlug = Array.isArray(slug) ? slug[0] : slug || '';
  const [refreshKey] = useState(0);
  const { post, isLoading, isError } = PostDetail(postSlug, refreshKey);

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

      <div className="grid grid-cols-12 gap-8 mt-8">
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
          <PostRecentSection
            category={post.category.id}
            href="/documents"
            type="document"
          />

          <div className="pt-10">
            <PostRecentSection
              href="/documents"
              type="document"
              title="Tất Cả Bài Viết"
            />
          </div>
        </div>
      </div>
      <div className="mt-8 space-y-4">
        <div className="mb-6">
          <SectionTitle name="Bình Luận" />
        </div>
        <Comment postId={post.id} />
        <BlogCommentsSection postId={post.id} />
      </div>
      <Contact />
    </Container>
  );
};

export default Page;
