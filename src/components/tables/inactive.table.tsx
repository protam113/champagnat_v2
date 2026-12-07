'use client';

import type React from 'react';
//UI components

import {
  Badge,
  Button,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/src/components/ui';
import { useActiveUser } from '@/src/hooks';
import { UserInactiveColumns, UserResponse, UserTableProps } from '@/src/types';
import { CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { UserAvatar } from '../design/avatar.design';
import { NotiPostError, NotiPostNull } from '../loading';

export const InactiveUserTable: React.FC<UserTableProps> = ({
  users,
  isLoading,
  isError,
  onRefresh,
}) => {
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const { mutate: activateUsers, isPending } = useActiveUser();

  const handleSelectUser = (userId: string, checked: boolean) => {
    if (checked) {
      setSelectedUserIds((prev) => [...prev, userId]);
    } else {
      setSelectedUserIds((prev) => prev.filter((id) => id !== userId));
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked && users) {
      // Only select non-admin users
      const selectableUserIds = users
        .filter((user) => user.role !== 'admin')
        .map((user) => user.id);
      setSelectedUserIds(selectableUserIds);
    } else {
      setSelectedUserIds([]);
    }
  };

  const handleApproveUsers = () => {
    if (selectedUserIds.length === 0) {
      toast.error('Vui lòng chọn ít nhất một người dùng để kích hoạt');
      return;
    }

    activateUsers(
      { user_ids: selectedUserIds },
      {
        onSuccess: () => {
          toast.success(
            `Đã kích hoạt ${selectedUserIds.length} người dùng thành công`
          );
          setSelectedUserIds([]);
          // Trigger refresh of the table data
          if (onRefresh) {
            onRefresh();
          }
        },
        onError: (error) => {
          toast.error('Có lỗi xảy ra khi kích hoạt người dùng');
          console.error('Activation error:', error);
        },
      }
    );
  };

  const isAllSelected =
    users && users.length > 0
      ? users
          .filter((user) => user.role !== 'admin')
          .every((user) => selectedUserIds.includes(user.id))
      : false;

  const selectableUsersCount =
    users?.filter((user) => user.role !== 'admin').length || 0;

  return (
    <>
      {/* Approve Button - Show when users are selected */}
      {selectedUserIds.length > 0 && (
        <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700">
              Đã chọn {selectedUserIds.length} người dùng
            </span>
            <Button
              onClick={handleApproveUsers}
              disabled={isPending}
              className="bg-green-600 hover:bg-green-700 text-white"
              size="sm"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              {isPending ? 'Đang xử lý...' : 'Kích hoạt danh sách'}
            </Button>
          </div>
        </div>
      )}

      <div className="border">
        <Table>
          <TableHeader className="bg-table-header text-gray-700 font-bold">
            <TableRow>
              {/* Select All Checkbox */}
              <TableHead className="w-12">
                <input
                  type="checkbox"
                  checked={isAllSelected && selectableUsersCount > 0}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  disabled={selectableUsersCount === 0}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
              </TableHead>
              {UserInactiveColumns.map((col) => (
                <TableHead key={col.key} className={col.className}>
                  {col.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody className="bg-row">
            {isError ? (
              <TableRow>
                <TableCell
                  colSpan={UserInactiveColumns.length + 2}
                  className="text-center"
                >
                  <NotiPostError />
                </TableCell>
              </TableRow>
            ) : isLoading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Skeleton className="h-4 w-4 rounded" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-4 rounded" />
                  </TableCell>
                  {UserInactiveColumns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : users && users.length > 0 ? (
              users.map((user: UserResponse) => (
                <TableRow
                  key={user.id}
                  className={`hover:bg-gray-50 ${
                    selectedUserIds.includes(user.id) ? 'bg-blue-50' : ''
                  }`}
                >
                  {/* Checkbox Column */}
                  <TableCell>
                    {user.role !== 'admin' ? (
                      <input
                        type="checkbox"
                        checked={selectedUserIds.includes(user.id)}
                        onChange={(e) =>
                          handleSelectUser(user.id, e.target.checked)
                        }
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                      />
                    ) : null}
                  </TableCell>
                  {UserInactiveColumns.map((col) => {
                    let cellContent: React.ReactNode = '';

                    if (col.key === 'name') {
                      cellContent = user.username ? (
                        <div className="flex items-center space-x-3">
                          <UserAvatar
                            key={user.id}
                            url={
                              // user.avatarUrl ||
                              '/logo_c.svg'
                            }
                            username={user.username}
                          />
                          <div className="flex flex-col">
                            {user.first_name && (
                              <span className="font-bold">
                                {user.first_name} {user.last_name}
                              </span>
                            )}
                            {user.username && (
                              <span className="text-gray-400">
                                @{user.username}
                              </span>
                            )}
                          </div>
                        </div>
                      ) : (
                        ''
                      );
                    } else if (col.key === 'email') {
                      cellContent = user.email;
                    } else if (col.key === 'phone') {
                      cellContent = user.phone_number;
                    } else if (col.key === 'role') {
                      const roleConfig = {
                        admin: {
                          variant: 'default' as const,
                          className: 'bg-main text-white',
                        },
                        manager: {
                          variant: 'default' as const,
                          className: 'bg-blue-500 text-white',
                        },
                        user: {
                          variant: 'default' as const,
                          className: 'bg-gray-500 text-white',
                        },
                      };

                      const config =
                        roleConfig[user.role as keyof typeof roleConfig] ||
                        roleConfig.user;

                      cellContent = (
                        <Badge
                          variant={config.variant}
                          className={config.className}
                        >
                          {user.role}
                        </Badge>
                      );
                    } else if (col.key === 'action') {
                      // Don't show actions for Admin users
                      if (user.role === 'admin') {
                        cellContent = null;
                      } else {
                        cellContent = (
                          <div className="flex space-x-2">
                            {/* Action buttons can be added here if needed */}
                          </div>
                        );
                      }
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
                <TableCell
                  colSpan={UserInactiveColumns.length + 2}
                  className="text-center text-gray-500"
                >
                  <NotiPostNull message="Hiện tại không có người dùng. Vui lòng quay lại sau" />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
};
