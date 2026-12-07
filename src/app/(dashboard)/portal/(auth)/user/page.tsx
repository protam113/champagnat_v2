'use client';

import { RefreshButton } from '@/src/components/button';
import { UserDetailPanel } from '@/src/components/cards/user-detail.card';
import AuthHeading from '@/src/components/design/auth_heading.design';
import PaginationCustom from '@/src/components/design/pagination.design';
import { CreateManager } from '@/src/components/forms/create-manager.form';
import { PageSizeSelect } from '@/src/components/selects';
import RoleSelect from '@/src/components/selects/role-select';
import { UserTable } from '@/src/components/tables';
import { Button, Input } from '@/src/components/ui';
import { useCreateManager } from '@/src/hooks';
import { UserList } from '@/src/libs';
import { CreateManagerFormSchema } from '@/src/types/dtos';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Search } from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import type { z } from 'zod';

export default function Page() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [searchQuery, setSearchQuery] = useState('');
  const [actualSearchQuery, setActualSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>();

  // Create member dialog state
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const { mutate: registerAccount, isPending } = useCreateManager();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof CreateManagerFormSchema>>({
    resolver: zodResolver(CreateManagerFormSchema),
    defaultValues: {
      username: '',
      email: '',
      last_name: '',
      first_name: '',
      password: '',
      confirmPassword: '',
      phone_number: '',
    },
  });

  const params = {
    search: actualSearchQuery || undefined,
    ...(selectedRole !== 'all' && { role: selectedRole }),

    limit: pageSize,
  };

  const { users, isLoading, isError, pagination } = UserList(
    currentPage,
    params,
    refreshKey
  );

  const totalPages = Math.ceil(pagination.total / pageSize);

  const handlePageSizeChange = (value: string) => {
    const newSize = parseInt(value, 10);
    setPageSize(newSize);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      setActualSearchQuery(searchQuery.trim());
      setCurrentPage(1);
    }
  };

  const handleRoleChange = (value: string) => {
    setSelectedRole(value);
    setCurrentPage(1);
    setRefreshKey((prev) => prev + 1);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setActualSearchQuery('');
    setCurrentPage(1);
  };

  const onSubmitCreateUser = (
    values: z.infer<typeof CreateManagerFormSchema>
  ) => {
    // Remove confirmPassword and sanitize inputs before sending to API
    const { confirmPassword, ...submitData } = values;

    const formattedData = {
      ...submitData,
      username: submitData.username.trim(),
      email: submitData.email.trim(),
      first_name: submitData.first_name.trim(),
      last_name: submitData.last_name.trim(),
      phone_number: submitData.phone_number?.trim() || undefined,
    };

    registerAccount(formattedData, {
      onSuccess: () => {
        setIsCreateDialogOpen(false);
        reset();
        handleRefresh();
        toast.success('Quản trị viên được tạo thành công!');
      },
      onError: (error: any) => {
        const errorMsg =
          error?.response?.data?.message ||
          error?.message ||
          'Tạo quản trị viên thất bại';
        toast.error(errorMsg);
      },
    });
  };

  const handleOpenCreateDialog = () => {
    reset();
    setIsCreateDialogOpen(true);
  };

  return (
    <>
      <div className="p-8 min-h-screen bg-white rounded-lg">
        <div className="flex items-center justify-between">
          <AuthHeading
            name="Danh sách người dùng"
            desc="Quản lý người dùng và vai trò"
          />
          <div className="space-x-2 flex">
            <Button
              onClick={handleOpenCreateDialog}
              className="bg-main text-white flex text-base hover:bg-primary-800"
            >
              <Plus className="mr-2 h-4 w-4" />
              Tạo quản trị viên
            </Button>
          </div>
        </div>
        <div className="md:flex col flex-col-2 bg-gray-50 border-gray-300 border md:flex-row justify-between items-center mb-2 mt-8 p-2 border-b-4 rounded-md border-b-main">
          <div className="flex items-center  gap-4">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search title (Press Enter)"
                className="pl-10 text-xs pr-8 rounded-md h-10 border-gray-300 bg-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
              />
              {searchQuery && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              )}
            </div>
            <RefreshButton onClick={handleRefresh} />
            <div className="flex items-center gap-4">
              <span className="text-xs text-main font-semibold">Show:</span>
              <PageSizeSelect
                handlePageSizeChange={handlePageSizeChange}
                pageSize={pageSize}
              />
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-main font-semibold">Vai trò :</span>
              <RoleSelect handleRoleChange={handleRoleChange} />
            </div>
          </div>
        </div>
        <UserTable users={users} isLoading={isLoading} isError={isError} />
        <PaginationCustom
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
      <UserDetailPanel users={users} />

      {/* Create Manager Dialog */}
      <CreateManager
        isOpen={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onSubmit={handleSubmit(onSubmitCreateUser)}
        register={register}
        errors={errors}
        isPending={isPending}
      />
    </>
  );
}
