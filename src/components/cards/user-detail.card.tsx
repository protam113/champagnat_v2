'use client';

import { useSelectedUserContext } from '@/src/contexts/use-selected-user.context';
import { UserResponse } from '@/src/types';
import { UserAvatar } from '../design/avatar.design';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '../ui';

interface UserDetailPanelProps {
  users: UserResponse[];
}

export const UserDetailPanel = ({ users }: UserDetailPanelProps) => {
  const { userId, clearSelectedUser } = useSelectedUserContext();

  const user = userId ? users.find((u) => u.id === userId) : null;
  const isOpen = !!userId;

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      clearSelectedUser();
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent side="right" className="bg-white w-120 p-4">
        <SheetHeader>
          <SheetTitle>Thông tin thành viên</SheetTitle>
          <SheetDescription className="sr-only">
            Xem thông tin thành viên
          </SheetDescription>
        </SheetHeader>

        {user ? (
          <div className="py-4">
            <div className="flex flex-col items-center mb-6">
              <UserAvatar
                url={user.avatar?.url || '/logo_c.svg'}
                username={user.username}
              />
              <h4 className="font-bold mt-3">
                {user.first_name} {user.last_name}
              </h4>
              <span className="text-gray-500 text-sm">@{user.username}</span>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Email</span>
                <span className="font-medium">{user.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Vai Trò</span>
                <span className="font-medium capitalize">{user.role}</span>
              </div>

              {user.phone_number && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Số điện thoại</span>
                  <span className="font-medium">{user.phone_number}</span>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="py-4 text-center text-gray-500">
            Không tin thấy thành viên
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
