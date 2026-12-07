'use client';

import type React from 'react';

import { Icons } from '@/src/assets/icons';
import { useDeletePosition } from '@/src/hooks';
import { PositionList } from '@/src/libs';
import { useAuthStore } from '@/src/store';
import {
  CommunityPositionColumns,
  CommunityPositionResponse,
  CommunityPositionTableProps,
} from '@/src/types';
import { truncateHtmlToText } from '@/src/utils';
import { useState } from 'react';
import PaginationCustom from '../design/pagination.design';
import { QuestionDialog } from '../forms/question.form';
import { UpdatePositionDialog } from '../forms/update-position.form';
import { NotiPostError, NotiPostNull } from '../loading';
import {
  Button,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui';

export const PositionListTable: React.FC<CommunityPositionTableProps> = ({
  communityId,
}) => {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<string | null>(null);
  const [selectedPosition, setSelectedPosition] =
    useState<CommunityPositionResponse | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const { userInfo } = useAuthStore();

  const filters = {
    limit: pageSize,
    community_id: communityId,
  };

  const { positions, isLoading, isError, pagination } = PositionList(
    currentPage,
    filters,
    refreshKey
  );

  const { mutate: deletePost } = useDeletePosition();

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

  const handleRowClick = (position: CommunityPositionResponse) => {
    setSelectedPosition(position);
    setUpdateDialogOpen(true);
  };

  const handleDeleteClick = (e: React.MouseEvent, positionId: string) => {
    e.stopPropagation(); // Prevent row click
    setPostToDelete(positionId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (postToDelete) {
      deletePost(postToDelete);
      setDeleteDialogOpen(false);
      setPostToDelete(null);
    }
  };

  return (
    <>
      <div>
        <Table className="rounded-md border border-gray-300">
          <TableHeader className="bg-table-header text-gray-700 font-bold rounded-md">
            <TableRow>
              {CommunityPositionColumns.map((col) => (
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
                  colSpan={CommunityPositionColumns.length + 1}
                  className="text-cente border-gray-300"
                >
                  <NotiPostError />
                </TableCell>
              </TableRow>
            ) : isLoading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Skeleton className="h-4 w-4 rounded-md border-gray-300" />
                  </TableCell>
                  {CommunityPositionColumns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : positions && positions.length > 0 ? (
              positions.map((post: CommunityPositionResponse) => (
                <TableRow
                  key={post.id}
                  onClick={() => handleRowClick(post)}
                  className="cursor-pointer hover:bg-gray-50 border-gray-300"
                >
                  {CommunityPositionColumns.map((col) => {
                    let cellContent: React.ReactNode = '';
                    if (col.key === 'title') {
                      cellContent = post.title ? (
                        <div className="flex flex-col">
                          <p className="font-bold hover:text-secondary hover:underline">
                            {post.title}
                          </p>
                          {post.description && (
                            <span className="text-gray-400">
                              {truncateHtmlToText(post.description, 200)}
                            </span>
                          )}
                        </div>
                      ) : (
                        ''
                      );
                    } else if (col.key === 'action') {
                      cellContent = (
                        <div className="flex items-center justify-end gap-4">
                          {['admin', 'manager'].includes(
                            userInfo?.role || ''
                          ) && (
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="flex items-center gap-1 text-sm text-red-600 hover:underline"
                                onClick={(e) => handleDeleteClick(e, post.id)}
                              >
                                <Icons.Trash className="w-4 h-4" />
                              </Button>
                            </div>
                          )}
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
                <TableCell colSpan={CommunityPositionColumns.length + 1}>
                  <NotiPostNull message="Hiện tại không có vai trò. Vui lòng quay lại sau" />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <PaginationCustom
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      <UpdatePositionDialog
        open={updateDialogOpen}
        onOpenChange={setUpdateDialogOpen}
        position={selectedPosition}
      />

      <QuestionDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        question="Bạn có chắc không"
        description="Thao tác này không thể hoàn tác. Thao tác này sẽ xóa vĩnh viễn vai trò."
        onConfirm={handleDeleteConfirm}
      />
    </>
  );
};
