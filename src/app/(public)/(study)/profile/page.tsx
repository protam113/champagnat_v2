'use client';

import { Icons } from '@/src/assets/icons';
import { RefreshButton } from '@/src/components/button';
import AuthHeading from '@/src/components/design/auth_heading.design';
import { CustomImage } from '@/src/components/design/image.component';
import PaginationCustom from '@/src/components/design/pagination.design';
import UpdateAvatar from '@/src/components/design/update-avatar';
import { ChangePasswordDialog } from '@/src/components/forms/change-pass.form';
import { PageSizeSelect } from '@/src/components/selects';
import { HistoryTable } from '@/src/components/tables/history.table';
import { Badge, Button, Card, CardContent, Input } from '@/src/components/ui';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/src/components/ui/form';
import { MyHistoryList } from '@/src/libs/response/historyLib';
import { useAuthStore } from '@/src/store';
import {
  UpdateProfileDTO,
  UpdateProfileSchema,
} from '@/src/types/dtos/auth/dto';
import { zodResolver } from '@hookform/resolvers/zod';
import { Calendar, Mail, Phone, Search, Shield } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

const ProfileTab = () => {
  const { userInfo, updateProfile, loading } = useAuthStore();
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAvatarUpdateComplete = () => {
    setIsUpdateDialogOpen(false);
  };

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const updateProfileForm = useForm<UpdateProfileDTO>({
    resolver: zodResolver(UpdateProfileSchema),
    defaultValues: {
      first_name: userInfo?.first_name || '',
      last_name: userInfo?.last_name || '',
      phone_number: userInfo?.phone_number || '',
    },
  });

  const handleEditClick = () => {
    updateProfileForm.reset({
      first_name: userInfo?.first_name || '',
      last_name: userInfo?.last_name || '',
      phone_number: userInfo?.phone_number || '',
    });
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    updateProfileForm.reset();
  };

  const handleSaveProfile = async (data: UpdateProfileDTO) => {
    const success = await updateProfile(data);
    if (success) {
      setIsEditing(false);
    }
  };

  const [refreshKey, setRefreshKey] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [searchQuery, setSearchQuery] = useState('');
  const [actualSearchQuery, setActualSearchQuery] = useState('');

  const params = {
    title: actualSearchQuery || undefined,
    page_size: pageSize,
  };

  const { histories, isLoading, isError, pagination } = MyHistoryList(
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

  const handleClearSearch = () => {
    setSearchQuery('');
    setActualSearchQuery('');
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6 p-8">
      <div className="flex w-full relative pt-6 pb-2">
        <h1 className="w-full text-2xl lg:text-4xl text-primary-900 font-bold capitalize">
          Thông Tin Cá Nhân
        </h1>
      </div>
      <Card className="rounded-md bg-white border-gray-300">
        <CardContent className="pt-6">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex flex-col items-center lg:items-start">
              <div className="relative group">
                {isUpdateDialogOpen ? (
                  <UpdateAvatar onComplete={handleAvatarUpdateComplete} />
                ) : (
                  <>
                    <div className="relative h-40 w-40 mb-4 overflow-hidden rounded-full border-4 border-gray-100 shadow-lg">
                      <CustomImage
                        src={userInfo?.avatar?.url || '/logo_c.svg'}
                        alt={userInfo?.first_name || 'N/A'}
                        className="object-cover"
                        fill
                        unoptimized={true}
                      />
                    </div>
                    <button
                      className="absolute bottom-4 right-0 bg-white text-blue-600 hover:bg-blue-600 hover:text-white text-xs font-medium px-3 py-1.5 rounded-full shadow-md transition-all duration-200 border border-blue-200"
                      onClick={() => setIsUpdateDialogOpen(!isUpdateDialogOpen)}
                    >
                      Thay đổi
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Profile Details */}
            <div className="flex-1 space-y-6">
              {/* Edit Button */}
              <div className="flex justify-end">
                <Button
                  onClick={() => setIsDialogOpen(true)}
                  className="bg-main mr-4 text-white hover:bg-primary-700"
                >
                  <Icons.Edit className="w-4 h-4 mr-2" />
                  Đổi Mật Khẩu
                </Button>
                {!isEditing ? (
                  <Button
                    onClick={handleEditClick}
                    className="bg-main text-white hover:bg-primary-700"
                  >
                    <Icons.Edit className="w-4 h-4 mr-2" />
                    Chỉnh sửa thông tin
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      onClick={handleCancelEdit}
                      variant="outline"
                      className="border-gray-300"
                    >
                      <Icons.X className="w-4 h-4 mr-2" />
                      Hủy
                    </Button>
                    <Button
                      onClick={updateProfileForm.handleSubmit(
                        handleSaveProfile
                      )}
                      disabled={loading}
                      className="bg-green-600 text-white border-green-300 hover:bg-green-700"
                    >
                      <Icons.Save className="w-4 h-4 mr-2" />
                      {loading ? 'Đang lưu...' : 'Lưu thay đổi'}
                    </Button>
                  </div>
                )}
              </div>

              <Form {...updateProfileForm}>
                <form className="space-y-6">
                  {/* Name & Username */}
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">
                        Họ và tên
                      </label>
                      {!isEditing ? (
                        <div className="flex items-center gap-3">
                          <Icons.User className="w-8 h-8 text-gray-400" />
                          <div>
                            <h2 className="text-2xl font-bold text-gray-900">
                              {userInfo?.first_name || 'N/A'}{' '}
                              {userInfo?.last_name || 'N/A'}
                            </h2>
                            <p className="text-sm text-gray-500 mt-0.5">
                              @{userInfo?.username}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-4">
                          <FormField
                            control={updateProfileForm.control}
                            name="first_name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Tên</FormLabel>
                                <FormControl>
                                  <Input placeholder="Nhập tên" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={updateProfileForm.control}
                            name="last_name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Họ và tên đệm</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Nhập họ và tên đệm"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      )}
                    </div>

                    {/* Role Badge */}
                    <div>
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">
                        Vai trò
                      </label>
                      <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 px-3 py-1.5">
                        <Shield className="w-4 h-4 mr-1.5" />
                        {userInfo?.role?.toUpperCase() || 'USER'}
                      </Badge>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t">
                    <div className="space-y-2 border-b border-main rounded-md">
                      <label className="text-base font-semibold text-gray-500 uppercase tracking-wide">
                        Địa chỉ Email
                      </label>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Mail className="w-5 h-5 text-blue-500" />
                        <span className="text-base font-medium text-gray-900">
                          {userInfo?.email || 'N/A'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 border-b border-main rounded-md">
                      <label className="text-base font-semibold text-gray-500 uppercase tracking-wide">
                        Số điện thoại
                      </label>
                      {!isEditing ? (
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <Phone className="w-5 h-5 text-green-500" />
                          <span className="text-base font-medium text-gray-900">
                            {userInfo?.phone_number || 'Chưa cung cấp'}
                          </span>
                        </div>
                      ) : (
                        <FormField
                          control={updateProfileForm.control}
                          name="phone_number"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input
                                  placeholder="Nhập số điện thoại"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}
                    </div>

                    <div className="space-y-2 border-b border-main rounded-md">
                      <label className="text-base font-semibold text-gray-500 uppercase tracking-wide">
                        ID Người dùng
                      </label>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Shield className="w-5 h-5 text-gray-500" />
                        <span className="text-base font-mono text-gray-700">
                          {userInfo?.id || 'N/A'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Timestamps */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t">
                    <div className="space-y-2 border-b border-main rounded-md">
                      <label className="text-base font-semibold text-gray-500 uppercase tracking-wide">
                        Thành viên từ
                      </label>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <Calendar className="w-5 h-5 text-blue-500" />
                        <div>
                          <p className="text-base font-medium text-gray-900">
                            {userInfo?.created_at
                              ? formatDate(userInfo.created_at)
                              : 'N/A'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 border-b border-main rounded-md">
                      <label className="text-base font-semibold text-gray-500 uppercase tracking-wide">
                        Cập nhật lần cuối
                      </label>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Calendar className="w-5 h-5 text-gray-500" />
                        <div>
                          <p className="text-base font-medium text-gray-900">
                            {userInfo?.updated_at
                              ? formatDate(userInfo.updated_at)
                              : 'N/A'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </Form>
            </div>
          </div>
        </CardContent>
      </Card>
      <AuthHeading name="Lịch sử đăng nhập" desc="Quản lý lịch sử đăng nhập" />
      <section className="bg-white p-8 rounded-lg">
        <div className="md:flex col bg-gray-50 rounded-md p-2 flex-col-2 md:flex-row justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Tìm kiếm tiêu đề (Nhấn Enter)"
                className="pl-10 text-xs pr-8 rounded-md h-10 bg-white"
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
              <span className="text-xs text-main font-semibold">Hiển thị:</span>
              <PageSizeSelect
                handlePageSizeChange={handlePageSizeChange}
                pageSize={pageSize}
              />
            </div>
          </div>
        </div>
        <div className="min-w-0">
          <HistoryTable
            histories={histories}
            isLoading={isLoading}
            isError={isError}
          />
        </div>
        <PaginationCustom
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </section>

      {/* Change Password Dialog */}
      <ChangePasswordDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </div>
  );
};

export default ProfileTab;
