'use client';

import type React from 'react';

import { formatSmartDate } from '@/src/utils/helpers/formatTime.helper';

import { Icons } from '@/src/assets/icons';
import { useSelectedCommunityContext } from '@/src/contexts/use-selected-community.context';
import { useDeleteCommunity } from '@/src/hooks';
import {
  CommunityColumns,
  CommunityResponse,
  CommunityTableProps,
} from '@/src/types';
import { statusConfig, truncateHtmlToText } from '@/src/utils';
import { useState } from 'react';
import { ImagePreview } from '../design/image-preview.component';
import { QuestionDialog } from '../forms/question.form';
import { UpdateCommuinityDialog } from '../forms/update-commuinity.form';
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

export const AuthCommunityListTable: React.FC<CommunityTableProps> = ({
  communities,
  isLoading,
  isError,
}) => {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<string | null>(null);
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
  const [communityToUpdate, setCommunityToUpdate] =
    useState<CommunityResponse | null>(null);
  const { communityId: selectedCommunityIdFromContext, setCommunityId } =
    useSelectedCommunityContext();

  const { mutate: deletePost } = useDeleteCommunity();

  const handleDeleteClick = (categoryId: string) => {
    setPostToDelete(categoryId);
    setDeleteDialogOpen(true);
  };

  const handleUpdateClick = (community: CommunityResponse) => {
    setCommunityToUpdate(community);
    setUpdateDialogOpen(true);
  };

  const handleRowClick = (communityId: string) => {
    setCommunityId(
      communityId === selectedCommunityIdFromContext ? null : communityId
    );
  };

  const handleDeleteConfirm = () => {
    if (postToDelete) {
      deletePost(postToDelete);
      setDeleteDialogOpen(false);
      setPostToDelete(null);
    }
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
              {CommunityColumns.map((col) => (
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
                  colSpan={CommunityColumns.length + 1}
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
                  {CommunityColumns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : communities && communities.length > 0 ? (
              communities.map((post: CommunityResponse) => (
                <TableRow
                  key={post.id}
                  onClick={() => handleRowClick(post.id)}
                  className={`cursor-pointer hover:bg-gray-50 ${
                    selectedCommunityIdFromContext === post.id
                      ? 'bg-blue-50'
                      : ''
                  }`}
                >
                  {CommunityColumns.map((col) => {
                    let cellContent: React.ReactNode = '';
                    if (col.key === 'title') {
                      cellContent = post.title ? (
                        <div className="flex flex-col">
                          <p className="font-bold hover:text-secondary hover:underline">
                            {post.title}
                          </p>
                          {post.content && (
                            <span className="text-gray-400">
                              {truncateHtmlToText(post.content, 100)}
                            </span>
                          )}
                        </div>
                      ) : (
                        ''
                      );
                    } else if (col.key === 'image') {
                      cellContent = (
                        <div className="flex items-center gap-3">
                          <ImagePreview
                            src={post.media?.url || '/img/logo_default.png'}
                            alt="Post"
                            width={150}
                            height={150}
                          />
                        </div>
                      );
                    } else if (col.key === 'status') {
                      const status = getStatusStyle(post.status);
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
                            @{post.created_by.username}
                          </span>
                          <span className="text-sm text-gray-600">
                            {post.created_by.first_name}{' '}
                            {post.created_by.last_name}
                          </span>
                        </div>
                      );
                    } else if (col.key === 'created') {
                      cellContent = (
                        <div className="flex items-center gap-3">
                          <span className="font-medium">
                            {formatSmartDate(post.created_at)}
                          </span>
                        </div>
                      );
                    } else if (col.key === 'founded') {
                      cellContent = (
                        <div className="flex items-center gap-3">
                          <span className="font-medium">
                            {formatSmartDate(post.founding_date)}
                          </span>
                        </div>
                      );
                    } else if (col.key === 'action') {
                      cellContent = (
                        <div className="flex items-center justify-end gap-4">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUpdateClick(post);
                            }}
                          >
                            <Icons.PencilIcon className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="flex items-center gap-1 text-sm text-red-600 hover:underline"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteClick(post.id);
                            }}
                          >
                            <Icons.Trash className="w-4 h-4" />
                          </Button>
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
                <TableCell colSpan={CommunityColumns.length + 1}>
                  <NotiPostNull message="Hiện tại không có bài viết. Vui lòng quay lại sau" />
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
        description="Thao tác này không thể hoàn tác. Thao tác này sẽ xóa vĩnh viễn cộng đoàn này."
        onConfirm={handleDeleteConfirm}
      />

      <UpdateCommuinityDialog
        open={updateDialogOpen}
        onOpenChange={setUpdateDialogOpen}
        community_id={communityToUpdate?.id || ''}
        initialData={communityToUpdate}
      />
    </>
  );
};
