'use client';

import { AuthPushButton } from '@/src/components/button';
import { RefreshButton } from '@/src/components/button/refresh.button';
import { CommunityDetailPanel } from '@/src/components/cards/commuinity.card';
import AuthHeading from '@/src/components/design/auth_heading.design';
import PaginationCustom from '@/src/components/design/pagination.design';
import { CreateCommuinityDialog } from '@/src/components/forms/commuinity.form';
import { PageSizeSelect } from '@/src/components/selects';
import { AuthCommunityListTable } from '@/src/components/tables/auth-commuinity.table';
import { Input } from '@/src/components/ui';
import { CommunityList } from '@/src/libs';
import { Search } from 'lucide-react';
import React, { useState } from 'react';

export default function Page() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [searchQuery, setSearchQuery] = useState('');
  const [actualSearchQuery, setActualSearchQuery] = useState('');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const filters = {
    ...(actualSearchQuery && { search: actualSearchQuery }),
    limit: pageSize,
  };

  const { communities, isLoading, isError, pagination } = CommunityList(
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

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      setActualSearchQuery(searchQuery.trim());
      setCurrentPage(1);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setActualSearchQuery('');
    setCurrentPage(1);
  };

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <>
      <div className="p-8 bg-white rounded-lg">
        <AuthHeading name="Cộng Đồng" desc="Quản lý các cộng đồng" />
        <section>
          <div className="md:flex col flex-col-2 md:flex-row bg-gray-50 justify-between items-center mb-6  rounded-md p-2 border-b border-b-main">
            <div className="flex items-center gap-4">
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Tìm kiếm tiêu đề (Enter)"
                  className="pl-10 pr-8 text-xs rounded-md h-10 bg-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                />
                {searchQuery && (
                  <button
                    onClick={handleClearSearch}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                )}
              </div>
              <RefreshButton onClick={handleRefresh} />

              <div className="flex items-center gap-4">
                <span className="text-xs text-main font-semibold">
                  Hiển thị:
                </span>
                <PageSizeSelect
                  handlePageSizeChange={handlePageSizeChange}
                  pageSize={pageSize}
                />
              </div>
            </div>
            <AuthPushButton
              onClick={() => setIsCreateDialogOpen(!isCreateDialogOpen)}
              label="Thêm Cộng Đoàn"
            />
          </div>

          <div className="min-w-0">
            <AuthCommunityListTable
              communities={communities}
              isLoading={isLoading}
              isError={isError}
              refreshKey={handleRefresh}
            />
          </div>

          <PaginationCustom
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </section>
      </div>

      <CommunityDetailPanel />

      <CreateCommuinityDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
      />
    </>
  );
}
