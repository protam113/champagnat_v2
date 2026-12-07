'use client';

import { Icons } from '@/src/assets/icons';
import { useDeleteSchedule } from '@/src/hooks';
import { FeastDetailCardProps } from '@/src/types/types/website/website.prop';
import { getFeastColor } from '@/src/utils';
import { X } from 'lucide-react';
import React, { useState } from 'react';
import { AuthPushButton } from '../button';
import { QuestionDialog } from '../forms/question.form';
import { CreateScheduleDialog } from '../forms/schedule.form';

const FeastDetailCard: React.FC<FeastDetailCardProps> = ({
  date,
  feasts,
  onClose,
  onDelete,
}) => {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<string | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  const { mutate: deletePost } = useDeleteSchedule();

  const handleDeleteClick = (categoryId: string) => {
    setPostToDelete(categoryId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (postToDelete) {
      deletePost(postToDelete, {
        onSuccess: () => {
          setDeleteDialogOpen(false);
          setPostToDelete(null);
          if (onDelete) {
            onDelete(postToDelete);
          }
        },
      });
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 bg-opacity-50 flex items-center justify-center z-50 p-4"
        onClick={handleBackdropClick}
      >
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800">
              {formatDate(date)}
            </h2>
            <div className="space-x-x p flex">
              <AuthPushButton
                onClick={() => setIsCreateDialogOpen(!isCreateDialogOpen)}
                label="Thêm Lễ"
              />

              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Đóng"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 overflow-y-auto max-h-[calc(80vh-120px)]">
            {feasts.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                Không có lễ nào trong ngày này
              </div>
            ) : (
              <div className="space-y-3">
                {feasts.map((feast) => (
                  <div
                    key={feast.id}
                    className={`p-4 rounded-lg ${getFeastColor(feast)} text-white relative group`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">
                          {feast.feast_name}
                        </h3>
                        {feast.feast_type && (
                          <p className="text-sm opacity-90 mb-1">
                            Loại: {feast.feast_type}
                          </p>
                        )}
                      </div>
                      {onDelete && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteClick(feast.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-white/20 rounded-lg"
                          title="Xóa lễ"
                        >
                          <Icons.Trash className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end p-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>

      <QuestionDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        question="Bạn có chắc không"
        description="Thao tác này không thể hoàn tác. Thao tác này sẽ xóa vĩnh viễn lễ."
        onConfirm={handleDeleteConfirm}
      />

      <CreateScheduleDialog
        open={isCreateDialogOpen}
        onOpenChange={(open) => {
          setIsCreateDialogOpen(open);
          if (!open && onDelete) {
            onDelete('');
          }
        }}
        selectedDate={date}
      />
    </>
  );
};

export default FeastDetailCard;
