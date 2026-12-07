'use client';

import { AuthPushButton } from '@/src/components/button';
import { RefreshButton } from '@/src/components/button/refresh.button';
import AuthHeading from '@/src/components/design/auth_heading.design';
import PaginationCustom from '@/src/components/design/pagination.design';
import { PageSizeSelect } from '@/src/components/selects';
import { PostCategorySelect } from '@/src/components/selects/category.select';
import { PostListTable } from '@/src/components/tables/post.table';
import { PostList } from '@/src/libs/response/postLib';
import { useState } from 'react';

export default function Page() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [selectStatus, setSelectStatus] = useState('');
  const [cateSlug, setCategorySlug] = useState('all');

  const filters = {
    ...(selectStatus && { status: selectStatus }),
    ...(cateSlug && cateSlug !== 'all' && { category_id: cateSlug }),
    limit: pageSize,
    type: 'blog',
  };

  const { posts, isLoading, isError, pagination } = PostList(
    currentPage,
    filters,
    refreshKey
  );

  const handlePageSizeChange = (value: string) => {
    const newSize = parseInt(value, 10);
    setPageSize(newSize);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(pagination.total / pageSize);

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const handleStatusChange = (value: string) => {
    setSelectStatus(value === 'all' ? '' : value);
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="p-8 bg-white rounded-lg">
      <AuthHeading name="Giáo Hội" desc="Quản lý bài viết về giáo hội" />
      <section>
        <div className="md:flex col flex-col-2 md:flex-row justify-between items-center mb-6 bg-gray-50 rounded-md p-2 border-b border-b-main">
          <div className="flex items-center gap-4">
            <RefreshButton onClick={handleRefresh} />

            <div className="flex items-center gap-4">
              <span className="text-xs text-main font-semibold">Hiển thị:</span>
              <PageSizeSelect
                handlePageSizeChange={handlePageSizeChange}
                pageSize={pageSize}
              />
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-main font-semibold">Danh Mục:</span>
              <PostCategorySelect
                selectedCategory={cateSlug}
                handleCategoryChange={(value) => {
                  setCategorySlug(value);
                  setCurrentPage(1);
                }}
                type="blog"
              />
            </div>
          </div>
          <AuthPushButton
            href="/portal/blog/create-post"
            label="Tạo Bài viết"
          />
        </div>

        <div className="min-w-0">
          <PostListTable
            posts={posts}
            isLoading={isLoading}
            isError={isError}
            refreshKey={handleRefresh}
            href="blog"
          />
        </div>

        <PaginationCustom
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </section>
    </div>
  );
}
