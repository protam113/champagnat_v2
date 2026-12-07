'use client';

import { BackButton } from '@/src/components/button';
import CategoryTag from '@/src/components/cards/category.card';
import { PageIntroCard } from '@/src/components/cards/page.card';
import Container from '@/src/components/design/container';
import Contact from '@/src/components/forms/contact.form';
import PostCateSections from '@/src/components/pages/sections/post-cate.section';
import { CategoryDetail } from '@/src/libs/response/categoryLib';
import { Loader2 } from 'lucide-react';
import { useParams } from 'next/navigation';

const Page = () => {
  const { slug } = useParams();
  const cateSlug = Array.isArray(slug) ? slug[0] : slug || '';

  const { category, isLoading, isError } = CategoryDetail(cateSlug, 0);

  if (isLoading) {
    return (
      <Container>
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
        </div>
      </Container>
    );
  }

  if (isError) {
    return (
      <Container>
        <BackButton path="/blogs" />
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
          <p className="text-red-500 text-lg font-semibold mb-2">
            Lỗi khi tải danh mục
          </p>
          <p className="text-gray-600">Vui lòng thử lại sau</p>
        </div>
      </Container>
    );
  }

  if (!category) {
    return (
      <Container>
        <BackButton path="/blogs" />
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
          <p className="text-gray-600 text-lg">Không tìm thấy danh mục</p>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <BackButton path="/documes" />

      <PageIntroCard
        title={category.title || 'Tư Liệu'}
        content={
          category.description ||
          'Bài viết không chỉ để đọc, mà còn để cảm nhận và suy ngẫm.'
        }
      />
      <div className="mt-6 mb-4">
        <CategoryTag type="document" href="/documents/category" />
      </div>
      <PostCateSections
        href="documents"
        type="document"
        category={category.id}
      />

      <Contact />
    </Container>
  );
};

export default Page;
