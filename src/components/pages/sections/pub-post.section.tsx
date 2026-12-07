'use client';

import { PaginationData } from '@/src/types/types/base/base.type';
import { formatSmartDate } from '@/src/utils/helpers/formatTime.helper';
import { motion } from 'framer-motion';
import React, { Suspense, useMemo } from 'react';
import ContainerComponent from '../../design/container';
import PaginationCustom from '../../design/pagination.design';
import SectionTitle from '../../design/title.design';
import { NotiPostError, NotiPostNull } from '../../loading';
import SkeletonCard from '../../loading/skeleton.loading';

const LazyPubPostProb = React.lazy(() => import('./pub-post.card'));

interface PubPostSectionsProps {
  href: string;
  data: any[];
  isLoading: boolean;
  isError: boolean;
  pagination: PaginationData;
  currentPage: number;
  onPageChange: (page: number) => void;
  title?: string;
}

const PubPostSections = ({
  href,
  data,
  isLoading,
  isError,
  pagination,
  currentPage,
  onPageChange,
  title = 'TẤT CẢ BÀI VIẾT',
}: PubPostSectionsProps) => {
  const dataSource = useMemo(() => data, [data]);

  if (isError) {
    return (
      <main>
        <ContainerComponent>
          <NotiPostError />
        </ContainerComponent>
      </main>
    );
  }

  if (!isLoading && pagination.total === 0) {
    return (
      <main>
        <ContainerComponent>
          <NotiPostNull message="Hiện tại không có bài viết. Vui lòng quay lại sau" />
        </ContainerComponent>
      </main>
    );
  }

  const totalPages =
    pagination.page_size > 0
      ? Math.ceil(pagination.total / pagination.page_size)
      : 1;

  return (
    <main>
      <ContainerComponent>
        <SectionTitle name={title} />

        <motion.div
          key={currentPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {isLoading
            ? Array(6)
                .fill(0)
                .map((_, index) => <SkeletonCard key={index} />)
            : dataSource.map((post) => (
                <Suspense
                  fallback={<div className="opacity-0"></div>}
                  key={post.id}
                >
                  <LazyPubPostProb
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
                    image={post.media?.url || '/img/logo_default.png'}
                    href={href}
                  />
                </Suspense>
              ))}
        </motion.div>

        {pagination.total > 0 && (
          <PaginationCustom
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        )}
      </ContainerComponent>
    </main>
  );
};

export default PubPostSections;
