'use client';

import type React from 'react';
import { useState } from 'react';

import {
  Button,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/src/components/ui';

import { Icons } from '@/src/assets/icons';
import { useDeleteCategory } from '@/src/hooks';
import {
  CategoryColumns,
  CategoryResponse,
  CategoryStatus,
  CategoryTableProps,
  CategoryType,
} from '@/src/types';
import { formatSmartDate } from '@/src/utils';
import { ImagePreview } from '../design/image-preview.component';
import { QuestionDialog } from '../forms/question.form';
import { UpdateCategoryDialog } from '../forms/upadate-category.form';
import { ErrorCustom, NotiPostNull } from '../loading';

const typeConfig: Record<string, { bg: string; text: string; label: string }> =
  {
    [CategoryType.BLOG]: {
      bg: 'bg-green-100',
      text: 'text-green-700',
      label: 'Giáo Hội',
    },
    [CategoryType.NEWS]: {
      bg: 'bg-yellow-100',
      text: 'text-yellow-700',
      label: 'Tin Tức',
    },
    [CategoryType.DOCUMENT]: {
      bg: 'bg-blue-400',
      text: 'text-white',
      label: 'Tư Liệu',
    },
    [CategoryType.MISSION]: {
      bg: 'bg-red-400',
      text: 'text-white',
      label: 'Sứ Vụ',
    },
  };

const statusConfig: Record<
  string,
  { bg: string; text: string; label: string }
> = {
  [CategoryStatus.ACTIVE]: {
    bg: 'bg-green-100',
    text: 'text-green-700',
    label: 'Show',
  },
  [CategoryStatus.INACTIVE]: {
    bg: 'bg-red-200',
    text: 'text-red-700',
    label: 'Hide',
  },
};

export const CategoryListTable: React.FC<CategoryTableProps> = ({
  categories,
  isLoading,
  isError,
}) => {
  const { mutate: deleteCategory } = useDeleteCategory();

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<string | null>(null);

  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
  const [categoryToUpdate, setCategoryToUpdate] =
    useState<CategoryResponse | null>(null);

  const handleDeleteClick = (categoryId: string) => {
    setCategoryToDelete(categoryId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (categoryToDelete) {
      deleteCategory(categoryToDelete);
      setDeleteDialogOpen(false);
      setCategoryToDelete(null);
    }
  };

  const handleUpdateClick = (category: CategoryResponse) => {
    setCategoryToUpdate(category);
    setUpdateDialogOpen(true);
  };

  const getTypeStyle = (type: string) => {
    return (
      typeConfig[type] || {
        bg: 'bg-gray-100',
        text: 'text-gray-700',
        label: type,
      }
    );
  };

  const getStatusStyle = (status: string) => {
    return (
      statusConfig[status] || {
        bg: 'bg-gray-100',
        text: 'text-gray-700',
        label: status,
      }
    );
  };

  return (
    <>
      <div className="border border-gray-300">
        <Table className="rounded-md border-gray-300">
          <TableHeader className="bg-table-header text-gray-700 font-bold rounded-md">
            <TableRow>
              {CategoryColumns.map((col) => (
                <TableHead key={col.key} className={col.className}>
                  {col.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody className="bg-row rounded-md">
            {isError ? (
              <TableRow>
                <TableCell
                  colSpan={CategoryColumns.length + 1}
                  className="text-cente border-gray-300"
                >
                  <ErrorCustom />
                </TableCell>
              </TableRow>
            ) : isLoading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Skeleton className="h-4 w-4 rounded-md border-gray-300" />
                  </TableCell>
                  {CategoryColumns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : categories && categories.length > 0 ? (
              categories.map((category: CategoryResponse) => (
                <TableRow key={category.id} className="border-gray-300">
                  {CategoryColumns.map((col) => {
                    let cellContent: React.ReactNode = '';
                    if (col.key === 'title') {
                      cellContent = category.title ? (
                        <div className="flex flex-col">
                          {category.title && (
                            <p className="font-bold hover:text-secondary hover:underline">
                              {category.title}
                            </p>
                          )}
                        </div>
                      ) : (
                        ''
                      );
                    } else if (col.key === 'type') {
                      const type = getTypeStyle(category.type);
                      cellContent = (
                        <div className="flex items-center gap-3">
                          <span
                            className={`px-2 py-1 text-xs rounded-md font-medium ${type.bg} ${type.text}`}
                          >
                            {type.label}
                          </span>
                        </div>
                      );
                    } else if (col.key === 'status') {
                      const status = getStatusStyle(category.status);
                      cellContent = (
                        <div className="flex items-center gap-3">
                          <span
                            className={`px-2 py-1 text-xs rounded-md font-medium ${status.bg} ${status.text}`}
                          >
                            {status.label}
                          </span>
                        </div>
                      );
                    } else if (col.key === 'author') {
                      cellContent = (
                        <div className="flex flex-col gap-1">
                          <span className="font-medium text-primary-600">
                            @{category.created_by.username}
                          </span>
                          <span className="text-sm text-gray-600">
                            {category.created_by.first_name}{' '}
                            {category.created_by.last_name}
                          </span>
                        </div>
                      );
                    } else if (col.key === 'media') {
                      cellContent = (
                        <div className="flex items-center gap-3">
                          <ImagePreview
                            src={category.media?.url || '/img/logo_default.png'}
                            alt="Category"
                            width={150}
                            height={150}
                          />
                        </div>
                      );
                    } else if (col.key === 'created') {
                      cellContent = (
                        <div className="flex items-center gap-3">
                          <span className="font-medium">
                            {formatSmartDate(category.created_at)}
                          </span>
                        </div>
                      );
                    } else if (col.key === 'updated') {
                      cellContent = (
                        <div className="flex items-center gap-3">
                          <span className="font-medium">
                            {formatSmartDate(category.updated_at)}
                          </span>
                        </div>
                      );
                    } else if (col.key === 'action') {
                      cellContent = (
                        <div className="flex items-center justify-end gap-4">
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
                              onClick={() => handleUpdateClick(category)}
                            >
                              <Icons.PencilIcon className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="flex items-center gap-1 text-sm text-red-600 hover:underline"
                              onClick={() => handleDeleteClick(category.id)}
                            >
                              <Icons.Trash className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <TableCell key={col.key} className={col.className}>
                        {cellContent}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={CategoryColumns.length + 1}>
                  <NotiPostNull message="Hiện tại không có thể loại. Vui lòng quay lại sau" />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <QuestionDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        question="Bạn có chắc không"
        description="Thao tác này không thể hoàn tác. Thao tác này sẽ xóa vĩnh viễn danh mục."
        onConfirm={handleDeleteConfirm}
      />

      <UpdateCategoryDialog
        open={updateDialogOpen}
        onOpenChange={setUpdateDialogOpen}
        category={categoryToUpdate}
      />
    </>
  );
};
