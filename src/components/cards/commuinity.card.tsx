'use client';

import { useSelectedCommunityContext } from '@/src/contexts/use-selected-community.context';
import { CommunityDetail } from '@/src/libs';
import { useAuthStore } from '@/src/store';
import { useState } from 'react';
import { AuthPushButton } from '../button';
import { ImagePreview } from '../design/image-preview.component';
import SectionTitle from '../design/title.design';
import { CreateMemberDialog } from '../forms/member.form';
import { CreatePositionDialog } from '../forms/position.form';
import { MemberListTable } from '../tables/member.table';
import { PositionListTable } from '../tables/position.table';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '../ui';

export const CommunityDetailPanel = () => {
  const { communityId, clearSelectedCommunity } = useSelectedCommunityContext();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isCreatePositionDialogOpen, setIsCreatePositionDialogOpen] =
    useState(false);

  const { userInfo } = useAuthStore();

  const { post, isLoading, isError } = CommunityDetail(communityId || '', 0);

  const isOpen = !!communityId;

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      clearSelectedCommunity();
    }
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={handleOpenChange}>
        <SheetContent
          side="right"
          className="bg-white w-full max-w-[800px] sm:max-w-[800px] p-4 overflow-y-auto"
        >
          <SheetHeader>
            <SheetTitle>
              <SectionTitle name="Thông Tin Cộng Đoàn" />
            </SheetTitle>
            <SheetDescription className="sr-only">
              Xem thông tin cộng đoàn
            </SheetDescription>
          </SheetHeader>

          {isLoading ? (
            <div className="py-4 text-center text-gray-500">Đang tải...</div>
          ) : isError ? (
            <div className="py-4 text-center text-red-500">
              Lỗi khi tải thông tin
            </div>
          ) : post ? (
            <div className="py-4">
              <div className="flex flex-col items-center mb-6">
                <ImagePreview
                  src={post.media?.url || '/img/logo_default.png'}
                  alt="Post"
                  width={150}
                  height={150}
                />

                <h4 className="font-bold text-xl">{post.title}</h4>
                {post.founding_date && (
                  <span className="text-gray-500 text-sm mt-1">
                    Thành lập:{' '}
                    {new Date(post.founding_date).toLocaleDateString('vi-VN')}
                  </span>
                )}
              </div>

              <div className="space-y-3 text-sm">
                {post.content && (
                  <div>
                    <span className="text-gray-500 font-medium">Nội dung:</span>
                    <p className="mt-1 text-gray-700">{post.content}</p>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-500">Người tạo:</span>
                  <span className="font-medium">
                    {post.created_by?.first_name} {post.created_by?.last_name}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-4 text-center text-gray-500">
              Không tìm thấy thông tin cộng đoàn
            </div>
          )}
          <div className="space-y-8">
            <div>
              <div className="flex justify-between">
                <SectionTitle name="Thành viên" />
                {['admin', 'manager'].includes(userInfo?.role || '') && (
                  <AuthPushButton
                    onClick={() => setIsCreateDialogOpen(!isCreateDialogOpen)}
                    label="Thêm Thành Viên"
                  />
                )}
              </div>
              {isOpen && post?.id && (
                <div className="mt-4 p-2">
                  <MemberListTable communityId={post.id} />
                </div>
              )}
            </div>
            <div>
              <div className="flex justify-between">
                <SectionTitle name="Vai trò" />
                {['admin', 'manager'].includes(userInfo?.role || '') && (
                  <AuthPushButton
                    onClick={() =>
                      setIsCreatePositionDialogOpen(!isCreatePositionDialogOpen)
                    }
                    label="Thêm Vai Trò"
                  />
                )}
              </div>
              {isOpen && post?.id && (
                <div className="mt-4 p-2">
                  <PositionListTable communityId={post.id} />
                </div>
              )}
            </div>{' '}
          </div>
        </SheetContent>
      </Sheet>
      <CreateMemberDialog
        open={isCreateDialogOpen && !!post?.id}
        onOpenChange={setIsCreateDialogOpen}
        community_id={post?.id || ''}
      />

      <CreatePositionDialog
        open={isCreatePositionDialogOpen && !!post?.id}
        onOpenChange={setIsCreatePositionDialogOpen}
        community_id={post?.id || ''}
      />
    </>
  );
};
