'use client';

import { RefreshButton } from '@/src/components/button';
import AuthHeading from '@/src/components/design/auth_heading.design';
import PaginationCustom from '@/src/components/design/pagination.design';
import { PageSizeSelect } from '@/src/components/selects';
import { InactiveUserTable } from '@/src/components/tables/inactive.table';
import { Input } from '@/src/components/ui';
import { InactiveList } from '@/src/libs/response/userLib';
import { Search } from 'lucide-react';
import type React from 'react';
import { useState } from 'react';

export default function Page() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [searchQuery, setSearchQuery] = useState('');
  const [actualSearchQuery, setActualSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>();

  const params = {
    search: actualSearchQuery || undefined,
    ...(selectedRole !== 'all' && { role: selectedRole }),
    limit: pageSize,
  };

  const { users, isLoading, isError, pagination } = InactiveList(
    currentPage,
    params,
    refreshKey
  );

  const totalPages = Math.ceil(pagination.total / pageSize);

  const handlePageSizeChange = (value: string) => {
    const newSize = parseInt(value, 10);
    setPageSize(newSize);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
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

  return (
    <>
      <div className="p-8 min-h-screen bg-white rounded-lg">
        <div className="flex items-center justify-between">
          <AuthHeading
            name="Danh sách người dùng đăng ký"
            desc="Quản lý người dùng và vai trò"
          />
        </div>
        <div className="md:flex col flex-col-2 bg-gray-50 border-gray-300 border md:flex-row justify-between items-center mb-2 mt-8 p-2 border-b-4 rounded-md border-b-main">
          <div className="flex items-center  gap-4">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search title (Press Enter)"
                className="pl-10 text-xs pr-8 rounded-md h-10 border-gray-300 bg-white"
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
              <span className="text-xs text-main font-semibold">Show:</span>
              <PageSizeSelect
                handlePageSizeChange={handlePageSizeChange}
                pageSize={pageSize}
              />
            </div>
          </div>
        </div>
        <InactiveUserTable
          users={users}
          isLoading={isLoading}
          isError={isError}
          refreshKey={refreshKey.toString()}
          onRefresh={handleRefresh}
        />
        <PaginationCustom
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  );
}
