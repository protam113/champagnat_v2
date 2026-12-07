'use client';

import type React from 'react';

import { QueueColumns, QueueResponse, QueueTableProps } from '@/src/types';

import { Icons } from '@/src/assets/icons';
import { useSelectedQueueContext } from '@/src/contexts';
import { useDeleteQueue, useReviewQueue } from '@/src/hooks/queue/useQueue';
import { QueueDTO } from '@/src/types/dtos/queue/dto';
import { formatSmartDate, statusConfig } from '@/src/utils';
import { useState } from 'react';
import { QuestionDialog } from '../forms/question.form';
import { ReviewQueueDialog } from '../forms/review-queue.form';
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

export const QueueListTable: React.FC<QueueTableProps> = ({
  queues,
  isLoading,
  isError,
  refreshKey,
}) => {
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [reviewAction, setReviewAction] = useState<'approve' | 'reject'>(
    'approve'
  );
  const [queueToReview, setQueueToReview] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [queueToDelete, setQueueToDelete] = useState<string | null>(null);

  const { queueId: selectedQueueIdFromContext, setQueueId } =
    useSelectedQueueContext();

  const { mutate: reviewQueue } = useReviewQueue();
  const { mutate: deleteQueue } = useDeleteQueue();

  const handleRowClick = (queueId: string) => {
    setQueueId(queueId === selectedQueueIdFromContext ? null : queueId);
  };

  const handleReviewClick = (queueId: string, action: 'approve' | 'reject') => {
    setQueueToReview(queueId);
    setReviewAction(action);
    setReviewDialogOpen(true);
  };

  const handleReviewConfirm = (data: QueueDTO) => {
    if (queueToReview) {
      reviewQueue({ queueId: queueToReview, data });
      setReviewDialogOpen(false);
      setQueueToReview(null);
    }
  };

  const handleDeleteClick = (queueId: string) => {
    setQueueToDelete(queueId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (queueToDelete) {
      deleteQueue(queueToDelete);
      setDeleteDialogOpen(false);
      setQueueToDelete(null);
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

  const getActionLabel = (action: string) => {
    const actionMap: Record<string, string> = {
      create: 'Tạo mới',
      update: 'Cập nhật',
      delete: 'Xóa',
    };
    return actionMap[action] || action;
  };

  return (
    <>
      <div className="border border-gray-300">
        <Table className="rounded-md border-gray-300">
          <TableHeader className="bg-table-header text-gray-700 font-bold rounded-md">
            <TableRow>
              {QueueColumns.map((col) => (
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
                  colSpan={QueueColumns.length}
                  className="text-center border-gray-300"
                >
                  <NotiPostError />
                </TableCell>
              </TableRow>
            ) : isLoading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  {QueueColumns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : queues && queues.length > 0 ? (
              queues.map((queue: QueueResponse) => (
                <TableRow
                  key={queue.id}
                  onClick={() => handleRowClick(queue.id)}
                  className={`cursor-pointer hover:bg-gray-50 border-gray-300 ${
                    selectedQueueIdFromContext === queue.id ? 'bg-blue-50' : ''
                  }`}
                >
                  {QueueColumns.map((col) => {
                    let cellContent: React.ReactNode = '';

                    if (col.key === 'object_type') {
                      cellContent = (
                        <span className="px-2 py-1 text-xs rounded-md font-medium bg-purple-500/40 text-main">
                          {queue.object_type || 'N/A'}
                        </span>
                      );
                    } else if (col.key === 'title') {
                      cellContent = (
                        <div className="flex flex-col">
                          <p className="font-bold">
                            {queue.object_data?.title || 'Không có tiêu đề'}
                          </p>
                          <span className="text-xs text-gray-400">
                            ID: {queue.object_id}
                          </span>
                        </div>
                      );
                    } else if (col.key === 'action') {
                      cellContent = (
                        <span className="px-2 py-1 text-xs rounded-md font-medium bg-blue-500/40 text-main">
                          {getActionLabel(queue.action)}
                        </span>
                      );
                    } else if (col.key === 'status') {
                      const status = getStatusStyle(queue.status);
                      cellContent = (
                        <span
                          className={`px-2 py-1 text-xs rounded-md font-medium ${status.bg} ${status.text}`}
                        >
                          {status.label}
                        </span>
                      );
                    } else if (col.key === 'requested_by') {
                      cellContent = (
                        <div className="flex flex-col gap-1">
                          <span className="font-medium text-primary-600">
                            @{queue.requester.username}
                          </span>
                          <span className="text-sm text-gray-600">
                            {queue.requester.first_name}{' '}
                            {queue.requester.last_name}
                          </span>
                        </div>
                      );
                    } else if (col.key === 'requested_at') {
                      cellContent = (
                        <span className="text-sm">
                          {formatSmartDate(queue.requested_at)}
                        </span>
                      );
                    } else if (col.key === 'reviewed_by') {
                      cellContent = queue.reviewed_by ? (
                        <div className="flex flex-col gap-1">
                          <span className="font-medium text-primary-600">
                            @{queue.reviewer?.username}
                          </span>
                          <span className="text-sm text-gray-600">
                            {queue.reviewer?.first_name}{' '}
                            {queue.reviewer?.last_name}
                          </span>
                        </div>
                      ) : (
                        <span className="px-2 py-1 text-xs rounded-md font-medium bg-yellow-500/40 text-yellow-900">
                          Đang chờ duyệt
                        </span>
                      );
                    } else if (col.key === 'actions') {
                      cellContent = (
                        <div className="flex items-center justify-end gap-2">
                          {queue.status === 'pending' && (
                            <>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="flex items-center gap-1 text-sm text-green-600 hover:bg-green-50"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleReviewClick(queue.id, 'approve');
                                }}
                                title="Duyệt"
                              >
                                <Icons.BadgeInfo className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="flex items-center gap-1 text-sm text-red-600 hover:bg-red-50"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleReviewClick(queue.id, 'reject');
                                }}
                                title="Từ chối"
                              >
                                <Icons.X className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            className="flex items-center gap-1 text-sm text-gray-600 hover:bg-gray-50"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteClick(queue.id);
                            }}
                            title="Xóa"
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
                <TableCell colSpan={QueueColumns.length}>
                  <NotiPostNull message="Hiện tại không có yêu cầu nào. Vui lòng quay lại sau" />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <ReviewQueueDialog
        open={reviewDialogOpen}
        onOpenChange={setReviewDialogOpen}
        action={reviewAction}
        queueId={queueToReview || ''}
        onConfirm={handleReviewConfirm}
      />
      <QuestionDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        question="Bạn có chắc không?"
        description="Thao tác này không thể hoàn tác. Thao tác này sẽ xóa vĩnh viễn yêu cầu này."
        onConfirm={handleDeleteConfirm}
      />
    </>
  );
};
