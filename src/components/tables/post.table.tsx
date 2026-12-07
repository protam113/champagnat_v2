'use client';

import type React from 'react';

import { PostColumns, PostResponse } from '@/src/types';

import { Icons } from '@/src/assets/icons';
import { useDeletePost } from '@/src/hooks';
import { PostTableProps } from '@/src/types';
import {
  formatSmartDate,
  statusConfig,
  truncateHtmlToText,
  truncateText,
} from '@/src/utils';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ImagePreview } from '../design/image-preview.component';
import { QuestionDialog } from '../forms/question.form';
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

export const PostListTable: React.FC<PostTableProps> = ({
  posts,
  isLoading,
  isError,
  refreshKey,
  href,
}) => {
  const router = useRouter();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<string | null>(null);

  const { mutate: deletePost } = useDeletePost();

  const handleDeleteClick = (categoryId: string) => {
    setPostToDelete(categoryId);
    setDeleteDialogOpen(true);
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
              {PostColumns.map((col) => (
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
                  colSpan={PostColumns.length + 1}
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
                  {PostColumns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : posts && posts.length > 0 ? (
              posts.map((post: PostResponse) => (
                <TableRow key={post.id} className="border-gray-300">
                  {PostColumns.map((col) => {
                    let cellContent: React.ReactNode = '';
                    if (col.key === 'title') {
                      cellContent = post.title ? (
                        <Link
                          href={`/portal/${href}/${post.slug}`}
                          className="flex flex-col"
                        >
                          <p className="font-bold hover:text-secondary hover:underline">
                            {truncateText(post.title, 50)}
                          </p>
                          {post.content && (
                            <span className="text-gray-400">
                              {truncateHtmlToText(post.content, 100)}
                            </span>
                          )}
                        </Link>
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
                    } else if (col.key === 'category') {
                      cellContent = (
                        <div className="flex items-center gap-3">
                          <span
                            className={`px-2 py-1 text-xs rounded-md font-medium bg-blue-500/40 text-main`}
                          >
                            {post.category?.title || 'Unknow'}
                          </span>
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
                    } else if (col.key === 'updated') {
                      cellContent = (
                        <div className="flex items-center gap-3">
                          <span className="font-medium">
                            {formatSmartDate(post.updated_at)}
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
                              onClick={() =>
                                router.push(
                                  `/portal/${href}/${post.slug}/update`
                                )
                              }
                            >
                              <Icons.PencilIcon className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="flex items-center gap-1 text-sm text-red-600 hover:underline"
                              onClick={() => handleDeleteClick(post.id)}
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
                <TableCell colSpan={PostColumns.length + 1}>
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
        description="Thao tác này không thể hoàn tác. Thao tác này sẽ xóa vĩnh viễn bài viết."
        onConfirm={handleDeleteConfirm}
      />
    </>
  );
};
