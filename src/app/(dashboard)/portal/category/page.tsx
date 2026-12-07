'use client';

import { Search } from 'lucide-react';
import React, { useState } from 'react';
// import { CategoryListTable } from '@/components/tables/cms/category.table';
// import { CreateCategoryDialog } from '@/components/dialog/create-category.dialog';
import { AuthPushButton } from '@/src/components/button';
import { RefreshButton } from '@/src/components/button/refresh.button';
import AuthHeading from '@/src/components/design/auth_heading.design';
import PaginationCustom from '@/src/components/design/pagination.design';
import { CreateCategoryDialog } from '@/src/components/forms/category.form';
import { PageSizeSelect } from '@/src/components/selects';
import { TypeSelect } from '@/src/components/selects/type.select';
import { CategoryListTable } from '@/src/components/tables/category.table';
import { Input } from '@/src/components/ui';
import { CategoryList } from '@/src/libs/response/categoryLib';

export default function Page() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedType, setSelectedType] = useState('all');
  const [pageSize, setPageSize] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [actualSearchQuery, setActualSearchQuery] = useState('');
  const [selectStatus, setSelectStatus] = useState('');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const filters = {
    ...(actualSearchQuery && { search: actualSearchQuery }),
    ...(selectStatus && { status: selectStatus }),
    ...(selectedType && selectedType !== 'all' && { type: selectedType }),
  };

  const { categories, isLoading, isError, pagination } = CategoryList(
    currentPage,
    filters,
    refreshKey,
    pageSize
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

  const handleStatusChange = (value: string) => {
    setSelectStatus(value === 'all' ? '' : value);
    setRefreshKey((prev) => prev + 1);
  };

  const handleTypeChange = (value: string) => {
    setSelectedType(value);
    setCurrentPage(1);
  };

  return (
    <div>
      <AuthHeading name="Thể Loại" desc="Quản lý toàn bộ thể loại" />
      {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-2">
        <WelcomeBanner />
        <WelcomeBanner />
      </div> */}
      <section className="mt-4">
        <div className="md:flex col flex-col-2 md:flex-row justify-between items-center mb-6 bg-white rounded-md p-2 border-b border-b-main">
          <div className="flex items-center gap-4">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search title (Press Enter)"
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
              <span className="text-xs text-main font-semibold">Show:</span>
              <PageSizeSelect
                handlePageSizeChange={handlePageSizeChange}
                pageSize={pageSize}
              />
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-main font-semibold">Loại:</span>
              <TypeSelect
                handleTypeChange={handleTypeChange}
                selectedType={selectedType}
              />
            </div>
            {/* <div className="flex items-center gap-4">
              <span className="text-xs text-main font-semibold">Status:</span>
              <ReportStatusSelect handleStatusChange={handleStatusChange} />
            </div> */}
          </div>
          <AuthPushButton
            onClick={() => setIsCreateDialogOpen(!isCreateDialogOpen)}
            label="Tạo Thể Loại"
          />
        </div>

        <div className="min-w-0">
          <CategoryListTable
            categories={categories}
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

      <CreateCategoryDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
      />
    </div>
  );
}
