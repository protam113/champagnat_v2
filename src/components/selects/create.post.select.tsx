'use client';

import { Input } from '@/src/components/ui';
import { Check, ChevronDown, Loader2, Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { CategoryList } from '@/src/libs/response/categoryLib';
import { CategoryResponse } from '@/src/types/responses/category/data.response';

interface CategorySelectForCreateProps {
  value: string[];
  onValueChange: (errorIds: string[]) => void;
  placeholder?: string;
}

export function CategorySelectForCreate({
  value = [],
  onValueChange,
  placeholder = 'Chọn danh mục...',
}: CategorySelectForCreateProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [actualSearchQuery, setActualSearchQuery] = useState('');
  const [allErrors, setAllErrors] = useState<any[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const params = {
    search: actualSearchQuery || undefined,
    page_size: 10,
  };

  const { categories, isLoading, pagination } = CategoryList(
    currentPage,
    params,
    refreshKey
  );

  // Accumulate errors when loading more
  useEffect(() => {
    if (categories && currentPage === 1) {
      setAllErrors(categories);
    } else if (categories && currentPage > 1) {
      setAllErrors((prev) => {
        const existingIds = new Set(prev.map((e) => e.id));
        const newErrors = categories.filter((e: any) => !existingIds.has(e.id));
        return [...prev, ...newErrors];
      });
    }
  }, [categories, currentPage]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

  const handleLoadMore = () => {
    if (currentPage < pagination.total_page) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handleToggleError = (errorId: string) => {
    const newValue = value.includes(errorId)
      ? value.filter((id) => id !== errorId)
      : [...value, errorId];
    onValueChange(newValue);
  };

  const selectedErrors = allErrors.filter((e) => value.includes(e.id));

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-12 px-3 bg-white border border-input rounded-md flex items-center justify-between hover:bg-gray-50"
      >
        <div className="flex-1 overflow-hidden">
          {selectedErrors.length > 0 ? (
            <span className="text-sm truncate block">
              {selectedErrors.length} error(s) selected
            </span>
          ) : (
            <span className="text-sm text-muted-foreground">{placeholder}</span>
          )}
        </div>
        <ChevronDown className="h-4 w-4 text-gray-500 ml-2 shrink-0" />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
          {/* Search Input */}
          <div className="p-2 border-b">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search errors... (Press Enter)"
                className="pl-8 pr-8 h-8 text-sm rounded-md"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Error List */}
          <div className="max-h-[300px] overflow-y-auto">
            {isLoading && currentPage === 1 ? (
              <div className="px-3 py-4 text-sm text-gray-500 flex items-center justify-center">
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Loading...
              </div>
            ) : allErrors.length === 0 ? (
              <div className="px-3 py-4 text-sm text-gray-500 text-center">
                No errors found
              </div>
            ) : (
              allErrors.map((error: CategoryResponse) => (
                <div
                  key={error.id}
                  className="px-3 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                >
                  // View mode
                  <>
                    <div
                      className={`w-4 h-4 border rounded flex items-center justify-center cursor-pointer ${
                        value.includes(error.id)
                          ? 'bg-blue-500 border-blue-500'
                          : 'border-gray-300'
                      }`}
                      onClick={() => handleToggleError(error.id)}
                    >
                      {value.includes(error.id) && (
                        <Check className="h-3 w-3 text-white" />
                      )}
                    </div>
                    <span
                      className="flex-1 cursor-pointer"
                      onClick={() => handleToggleError(error.id)}
                    >
                      {error.title}
                    </span>
                  </>
                </div>
              ))
            )}

            {/* Load More Button */}
            {currentPage < pagination.total_page && (
              <div className="p-2 border-t">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={isLoading}
                  className="w-full py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-md disabled:opacity-50"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Loading...
                    </span>
                  ) : (
                    `Load More (${
                      pagination.total - allErrors.length
                    } remaining)`
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
