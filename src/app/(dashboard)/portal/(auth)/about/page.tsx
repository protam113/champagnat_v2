'use client';

import AuthHeading from '@/src/components/design/auth_heading.design';
import { useUpdateAbout } from '@/src/hooks';
import { AboutDetail } from '@/src/libs';
import { UpdateAboutDTO } from '@/src/types/dtos';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export default function Page() {
  const [refreshKey, setRefreshKey] = useState(0);
  const { about, isLoading, isError } = AboutDetail(refreshKey);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState<UpdateAboutDTO>({
    email: '',
    phone: '',
    address: '',
  });

  const updateAboutMutation = useUpdateAbout();

  // Load data cũ vào form khi có data hoặc chuyển sang chế độ edit
  useEffect(() => {
    if (about && isEditing) {
      setFormData({
        email: about.email || '',
        phone: about.phone || '',
        address: about.address || '',
      });
    }
  }, [about, isEditing]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email.trim()) {
      toast.error('Email là bắt buộc');
      return;
    }
    if (!formData.phone.trim()) {
      toast.error('Số điện thoại là bắt buộc');
      return;
    }
    if (!formData.address.trim()) {
      toast.error('Địa chỉ là bắt buộc');
      return;
    }

    try {
      // Gửi data với PATCH - chỉ gửi các field có giá trị
      const updateData: UpdateAboutDTO = {
        email: formData.email.trim() || about?.email || '',
        phone: formData.phone.trim() || about?.phone || '',
        address: formData.address.trim() || about?.address || '',
      };

      await updateAboutMutation.mutateAsync(updateData);
      toast.success('Cập nhật thông tin thành công!');
      setIsEditing(false);
      setRefreshKey((prev) => prev + 1);
    } catch (error: any) {
      toast.error(error.message || 'Lỗi khi cập nhật thông tin');
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      email: '',
      phone: '',
      address: '',
    });
  };

  return (
    <div className="p-8 min-h-screen bg-white rounded-lg">
      <AuthHeading
        name="Thông Tin Liên hệ"
        desc="Quản lý các thông tin liên hệ"
      />

      {!isEditing ? (
        // Chế độ xem thông tin
        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between border-b pb-4">
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-gray-700 w-32">Email:</span>
                {isLoading ? (
                  <span className="inline-block h-4 w-64 bg-gray-200 animate-pulse rounded" />
                ) : isError ? (
                  <span className="text-gray-600">maristvietnam@gmail.com</span>
                ) : (
                  <span className="text-gray-600">{about?.email}</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="font-semibold text-gray-700 w-32">
                  Số điện thoại:
                </span>
                {isLoading ? (
                  <span className="inline-block h-4 w-64 bg-gray-200 animate-pulse rounded" />
                ) : isError ? (
                  <span className="text-gray-600">0384543634 - 0345817993</span>
                ) : (
                  <span className="text-gray-600">{about?.phone}</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="font-semibold text-gray-700 w-32">
                  Địa chỉ:
                </span>
                {isLoading ? (
                  <span className="inline-block h-4 w-64 bg-gray-200 animate-pulse rounded" />
                ) : isError ? (
                  <span className="text-gray-600">Địa chỉ mặc định</span>
                ) : (
                  <span className="text-gray-600">{about?.address}</span>
                )}
              </div>
            </div>

            <button
              onClick={() => setIsEditing(true)}
              disabled={isLoading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Chỉnh sửa
            </button>
          </div>
        </div>
      ) : (
        // Chế độ chỉnh sửa
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nhập email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Số điện thoại <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nhập số điện thoại"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Địa chỉ <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nhập địa chỉ"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={updateAboutMutation.isPending}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {updateAboutMutation.isPending ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              disabled={updateAboutMutation.isPending}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Hủy
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
