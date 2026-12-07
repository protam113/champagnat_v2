'use client';

import type React from 'react';

import { Icons } from '@/src/assets/icons';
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
import { useSelectedUserContext } from '@/src/contexts/use-selected-user.context';
import {
  useDeleteUser,
  useDemoteManager,
  usePromoteManager,
} from '@/src/hooks';
import { UserColumns, UserResponse, UserTableProps } from '@/src/types';
import { useState } from 'react';
import { UserAvatar } from '../design/avatar.design';
import { QuestionDialog } from '../forms/question.form';
import { NotiPostError, NotiPostNull } from '../loading';

export const UserTable: React.FC<UserTableProps> = ({
  users,
  isLoading,
  isError,
}) => {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [promoteDialogOpen, setPromoteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const [userToPromote, setUserToPromote] = useState<string | null>(null);
  const [isPromoting, setIsPromoting] = useState(true);
  const { userId: selectedUserIdFromContext, setUserId } =
    useSelectedUserContext();

  const { mutate: deleteUser } = useDeleteUser();
  const { mutate: demoteUser } = useDemoteManager();
  const { mutate: promoteUser } = usePromoteManager();

  const handleRowClick = (userId: string) => {
    setUserId(userId === selectedUserIdFromContext ? null : userId);
  };

  const handleDeleteClick = (userId: string) => {
    setUserToDelete(userId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (userToDelete) {
      deleteUser(userToDelete);
      setDeleteDialogOpen(false);
      setUserToDelete(null);
    }
  };

  const handlePromoteDemoteClick = (userId: string, isManager: boolean) => {
    setUserToPromote(userId);
    setIsPromoting(!isManager);
    setPromoteDialogOpen(true);
  };

  const handlePromoteConfirm = () => {
    if (userToPromote) {
      if (isPromoting) {
        promoteUser(userToPromote);
      } else {
        demoteUser(userToPromote);
      }
      setPromoteDialogOpen(false);
      setUserToPromote(null);
    }
  };

  return (
    <>
      <div className="border">
        <Table>
          <TableHeader className="bg-table-header text-gray-700 font-bold">
            <TableRow>
              {UserColumns.map((col) => (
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
                  colSpan={UserColumns.length + 1}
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
                  {UserColumns.map((col) => (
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
                  onClick={() => handleRowClick(user.id)}
                  className={`cursor-pointer hover:bg-gray-50 ${
                    selectedUserIdFromContext === user.id ? 'bg-blue-50' : ''
                  }`}
                >
                  {UserColumns.map((col) => {
                    let cellContent: React.ReactNode = '';

                    if (col.key === 'name') {
                      cellContent = user.username ? (
                        <div className="flex items-center space-x-3">
                          <UserAvatar
                            key={user.id}
                            url={user.avatar?.url || '/logo_c.svg'}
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
                      if (user.role === 'admin') {
                        cellContent = null;
                      } else {
                        const isManager = user.role === 'manager';
                        cellContent = (
                          <div className="flex items-center justify-end gap-4">
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                className={`flex items-center gap-1 text-sm hover:underline ${
                                  isManager
                                    ? 'text-orange-600'
                                    : 'text-green-600'
                                }`}
                                onClick={() =>
                                  handlePromoteDemoteClick(user.id, isManager)
                                }
                                title={
                                  isManager
                                    ? 'Hạ cấp xuống User'
                                    : 'Thăng cấp lên Manager'
                                }
                              >
                                {isManager ? (
                                  <Icons.UserMinus className="w-4 h-4" />
                                ) : (
                                  <Icons.UserPlus className="w-4 h-4" />
                                )}
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="flex items-center gap-1 text-sm text-red-600 hover:underline"
                                onClick={() => handleDeleteClick(user.id)}
                              >
                                <Icons.Trash className="w-4 h-4" />
                              </Button>
                            </div>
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
                  colSpan={UserColumns.length + 1}
                  className="text-center text-gray-500"
                >
                  <NotiPostNull message="Hiện tại không có người dùng. Vui lòng quay lại sau" />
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
        description="Thao tác này không thể hoàn tác. Thao tác này sẽ xóa vĩnh viễn người dùng này."
        onConfirm={handleDeleteConfirm}
      />
      <QuestionDialog
        open={promoteDialogOpen}
        onOpenChange={setPromoteDialogOpen}
        question={isPromoting ? 'Thăng cấp người dùng?' : 'Hạ cấp quản lý?'}
        description={
          isPromoting
            ? 'Bạn có chắc muốn thăng cấp người dùng này lên Manager?'
            : 'Bạn có chắc muốn hạ cấp Manager này xuống User?'
        }
        onConfirm={handlePromoteConfirm}
      />
    </>
  );
};
