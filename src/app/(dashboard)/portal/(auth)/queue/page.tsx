'use client';

import { RefreshButton } from '@/src/components/button/refresh.button';
import { QueueDetailCard } from '@/src/components/cards/queue-detail.card';
import AuthHeading from '@/src/components/design/auth_heading.design';
import PaginationCustom from '@/src/components/design/pagination.design';
import { ReviewQueueDialog } from '@/src/components/forms/review-queue.form';
import {
  PageSizeSelect,
  QueueActionSelect,
  QueueObjectTypeSelect,
  QueueStatusSelect,
} from '@/src/components/selects';
import { QueueListTable } from '@/src/components/tables/queue.table';
import { useSelectedQueueContext } from '@/src/contexts/use-selected-queue.context';
import { useReviewQueue } from '@/src/hooks/queue/useQueue';
import { QueueList } from '@/src/libs/response/queueLib';
import { QueueDTO } from '@/src/types/dtos/queue/dto';
import { useState } from 'react';

export default function Page() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [selectStatus, setSelectStatus] = useState('all');
  const [selectAction, setSelectAction] = useState('all');
  const [selectObjectType, setSelectObjectType] = useState('all');
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [reviewAction, setReviewAction] = useState<'approve' | 'reject'>(
    'approve'
  );

  const { queueId, clearSelectedQueue } = useSelectedQueueContext();
  const { mutate: reviewQueue } = useReviewQueue();

  const filters = {
    ...(selectStatus && selectStatus !== 'all' && { status: selectStatus }),
    ...(selectAction && selectAction !== 'all' && { action: selectAction }),
    ...(selectObjectType &&
      selectObjectType !== 'all' && { object_type: selectObjectType }),
    limit: pageSize,
  };

  const { queues, isLoading, isError, pagination } = QueueList(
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
    setSelectStatus(value);
    setCurrentPage(1);
  };

  const handleActionChange = (value: string) => {
    setSelectAction(value);
    setCurrentPage(1);
  };

  const handleObjectTypeChange = (value: string) => {
    setSelectObjectType(value);
    setCurrentPage(1);
  };

  const handleReviewFromDetail = (action: 'approve' | 'reject') => {
    setReviewAction(action);
    setReviewDialogOpen(true);
  };

  const handleReviewConfirm = (data: QueueDTO) => {
    if (queueId) {
      reviewQueue({ queueId, data });
      setReviewDialogOpen(false);
      clearSelectedQueue();
      handleRefresh();
    }
  };

  const selectedQueue = queues.find((q) => q.id === queueId);

  return (
    <div className="p-8 bg-white rounded-lg">
      <AuthHeading name="Hàng Đợi Duyệt" desc="Quản lý các yêu cầu chờ duyệt" />
      <section className="relative">
        <div className="w-full">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-6 bg-gray-50 rounded-md p-4 border-b border-b-main">
            <div className="flex flex-wrap items-center gap-4">
              <RefreshButton onClick={handleRefresh} />

              <div className="flex items-center gap-2">
                <span className="text-xs text-main font-semibold">
                  Trạng thái:
                </span>
                <QueueStatusSelect
                  selectedStatus={selectStatus}
                  handleStatusChange={handleStatusChange}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-main font-semibold">
                  Hành động:
                </span>
                <QueueActionSelect
                  selectedAction={selectAction}
                  handleActionChange={handleActionChange}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-main font-semibold">Loại:</span>
                <QueueObjectTypeSelect
                  selectedType={selectObjectType}
                  handleTypeChange={handleObjectTypeChange}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-main font-semibold">
                  Hiển thị:
                </span>
                <PageSizeSelect
                  handlePageSizeChange={handlePageSizeChange}
                  pageSize={pageSize}
                />
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <QueueListTable
              queues={queues}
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
        </div>

        {/* Detail Panel - Slide from right */}
        {queueId && selectedQueue && (
          <>
            {/* Overlay */}
            <div
              className="fixed inset-0 bg-black/20 z-40"
              onClick={clearSelectedQueue}
            />

            {/* Sidebar */}
            <div className="fixed top-0 right-0 h-full w-[500px] bg-white shadow-2xl z-50 overflow-y-auto">
              <QueueDetailCard
                queue={selectedQueue}
                onClose={clearSelectedQueue}
                onApprove={() => handleReviewFromDetail('approve')}
                onReject={() => handleReviewFromDetail('reject')}
              />
            </div>
          </>
        )}
      </section>

      <ReviewQueueDialog
        open={reviewDialogOpen}
        onOpenChange={setReviewDialogOpen}
        action={reviewAction}
        queueId={queueId || ''}
        onConfirm={handleReviewConfirm}
      />
    </div>
  );
}
