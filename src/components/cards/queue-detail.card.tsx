'use client';

import { Icons } from '@/src/assets/icons';
import { QueueResponse } from '@/src/types';
import { formatSmartDate, statusConfig } from '@/src/utils';
import { Button } from '../ui';

interface QueueDetailCardProps {
  queue: QueueResponse;
  onClose: () => void;
  onApprove: () => void;
  onReject: () => void;
}

export const QueueDetailCard: React.FC<QueueDetailCardProps> = ({
  queue,
  onClose,
  onApprove,
  onReject,
}) => {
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
      activate: 'Kích hoạt',
      deactivate: 'Vô hiệu hóa',
    };
    return actionMap[action] || action;
  };

  const getObjectTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      post: 'Bài viết',
      event: 'Sự kiện',
      donation: 'Quyên góp',
      banner: 'Banner',
      category: 'Danh mục',
      community: 'Cộng đồng',
    };
    return typeMap[type] || type;
  };

  const status = getStatusStyle(queue.status);

  return (
    <div className="bg-white rounded-lg border border-gray-300 p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Chi tiết yêu cầu</h2>
          <p className="text-sm text-gray-500 mt-1">ID: {queue.id}</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700"
        >
          <Icons.X className="w-5 h-5" />
        </Button>
      </div>

      {/* Status Badge */}
      <div className="flex items-center gap-3">
        <span
          className={`px-3 py-1 text-sm rounded-md font-medium ${status.bg} ${status.text}`}
        >
          {status.label}
        </span>
        <span className="px-3 py-1 text-sm rounded-md font-medium bg-blue-500/40 text-main">
          {getActionLabel(queue.action)}
        </span>
        <span className="px-3 py-1 text-sm rounded-md font-medium bg-purple-500/40 text-main">
          {getObjectTypeLabel(queue.object_type)}
        </span>
      </div>

      {/* Object Info */}
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Thông tin đối tượng
          </h3>
          <div className="bg-gray-50 rounded-md p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Tiêu đề:</span>
              <span className="text-sm font-medium text-gray-900">
                {queue.object_data?.title || 'Không có tiêu đề'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">ID đối tượng:</span>
              <span className="text-sm font-mono text-gray-900">
                {queue.object_id}
              </span>
            </div>
            {queue.object_data?.slug && (
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Slug:</span>
                <span className="text-sm text-gray-900">
                  {queue.object_data.slug}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Requester Info */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Người yêu cầu
          </h3>
          <div className="bg-gray-50 rounded-md p-4 space-y-2">
            {queue.requester ? (
              <>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Tên:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {queue.requester.first_name} {queue.requester.last_name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Username:</span>
                  <span className="text-sm text-gray-900">
                    @{queue.requester.username}
                  </span>
                </div>
              </>
            ) : (
              <span className="text-sm text-gray-500">
                {queue.requested_by || 'N/A'}
              </span>
            )}
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Thời gian:</span>
              <span className="text-sm text-gray-900">
                {formatSmartDate(queue.requested_at)}
              </span>
            </div>
          </div>
        </div>

        {/* Reviewer Info */}
        {queue.reviewed_by ? (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">
              Người duyệt
            </h3>
            <div className="bg-gray-50 rounded-md p-4 space-y-2">
              {queue.reviewer ? (
                <>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Tên:</span>
                    <span className="text-sm font-medium text-gray-900">
                      {queue.reviewer.first_name} {queue.reviewer.last_name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Username:</span>
                    <span className="text-sm text-gray-900">
                      @{queue.reviewer.username}
                    </span>
                  </div>
                </>
              ) : (
                <span className="text-sm text-gray-500">
                  {queue.reviewed_by}
                </span>
              )}
              {queue.reviewed_at && (
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Thời gian:</span>
                  <span className="text-sm text-gray-900">
                    {formatSmartDate(queue.reviewed_at)}
                  </span>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">
              Trạng thái duyệt
            </h3>
            <div className="bg-yellow-50 rounded-md p-4 border border-yellow-200">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 text-sm rounded-md font-medium bg-yellow-500/40 text-yellow-900">
                  Đang chờ duyệt
                </span>
                <span className="text-sm text-yellow-800">
                  Yêu cầu này chưa được xem xét
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Reject Reason */}
        {queue.reject_reason && (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">
              Lý do từ chối
            </h3>
            <div className="bg-red-50 rounded-md p-4">
              <p className="text-sm text-red-900">{queue.reject_reason}</p>
            </div>
          </div>
        )}

        {/* Timestamps */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Thời gian
          </h3>
          <div className="bg-gray-50 rounded-md p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Tạo:</span>
              <span className="text-sm text-gray-900">
                {formatSmartDate(queue.created_at)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Cập nhật:</span>
              <span className="text-sm text-gray-900">
                {formatSmartDate(queue.updated_at)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      {queue.status === 'pending' && (
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <Button
            onClick={onApprove}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white"
          >
            <Icons.BadgeInfo className="w-4 h-4 mr-2" />
            Duyệt
          </Button>
          <Button onClick={onReject} className="flex-1 bg-red-500 text-white">
            <Icons.X className="w-4 h-4 mr-2" />
            Từ chối
          </Button>
        </div>
      )}
    </div>
  );
};
