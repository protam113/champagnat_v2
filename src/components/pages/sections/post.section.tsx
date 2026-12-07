'use client';

import { PostList } from '@/src/libs/response/postLib';
import { formatSmartDate } from '@/src/utils/helpers/formatTime.helper';
import { motion } from 'framer-motion';
import React, { Suspense, useMemo, useState } from 'react';
import CategoryTag from '../../cards/category.card';
import ContainerComponent from '../../design/container';
import PaginationCustom from '../../design/pagination.design';
import SectionTitle from '../../design/title.design';
import { NotiPostError, NotiPostNull } from '../../loading';
import SkeletonCard from '../../loading/skeleton.loading';

const LazyPostProb = React.lazy(() => import('./post.card'));

const PostSections = ({ type, href }: { type: string; href: string }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [refreshKey] = useState(0);
  const [selectedCategory] = useState<string | null>(null);

  const categoryQuery = selectedCategory ? selectedCategory : '';
  const filters = {
    type: type,
    page: currentPage,
    category: categoryQuery,
    status: 'show',
  };
  // Lấy danh sách tin tức từ API
  const { posts, isLoading, isError, pagination } = PostList(
    currentPage,
    filters,
    refreshKey
  );
  const dataSource = useMemo(() => posts, [posts]);

  // Kiểm tra dữ liệu
  if (isError) return <NotiPostError />;

  const totalPages = pagination.total || 1;
  const hasNoPosts =
    !isLoading && (pagination.total === 0 || dataSource.length === 0);

  return (
    <main>
      <ContainerComponent>
        <SectionTitle name="TẤT CẢ BÀI VIẾT" />
        <div className="mt-6 mb-4">
          <CategoryTag type="blog" href={`/${href}/category`} />
        </div>
        <motion.div
          key={currentPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {hasNoPosts ? (
            <div className="col-span-full">
              <NotiPostNull />
            </div>
          ) : isLoading ? (
            Array(6)
              .fill(0)
              .map((_, index) => <SkeletonCard key={index} />)
          ) : (
            dataSource.map((post) => (
              <Suspense
                fallback={<div className="opacity-0"></div>}
                key={post.id}
              >
                <LazyPostProb
                  id={post.id}
                  slug={post.slug}
                  title={post.title}
                  content={post.content}
                  date={formatSmartDate(post.created_at)}
                  author={
                    post.created_by?.first_name && post.created_by?.last_name
                      ? `${post.created_by.first_name} ${post.created_by.last_name}`.trim()
                      : post.created_by?.first_name ||
                        post.created_by?.last_name ||
                        'Unknown'
                  }
                  category={post.category?.title || 'Uncategorized'}
                  image={post.media?.url || '/img/logo_default.png'}
                  type={type}
                  href={href}
                />
              </Suspense>
            ))
          )}
        </motion.div>

        {!hasNoPosts && pagination.total > 0 && (
          <PaginationCustom
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </ContainerComponent>
    </main>
  );
};

export default PostSections;
