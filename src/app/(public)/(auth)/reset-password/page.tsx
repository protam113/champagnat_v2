'use client';

import { Icons } from '@/src/assets/icons';
import { Button, Input, Label } from '@/src/components/ui';
import { useAuthStore } from '@/src/store/store';
import {
  ResetPasswordDTO,
  ResetPasswordSchema,
} from '@/src/types/dtos/auth/dto';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

const ResetPasswordForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { resetPassword, loading } = useAuthStore();
  const [token, setToken] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<ResetPasswordDTO>({
    resolver: zodResolver(ResetPasswordSchema),
  });

  useEffect(() => {
    // Lấy token từ URL
    const tokenFromUrl = searchParams.get('token');

    if (!tokenFromUrl) {
      toast.error('Token không hợp lệ. Vui lòng thử lại.');
      router.back();
      return;
    }

    setToken(tokenFromUrl);
    // Set token vào form
    setValue('token', tokenFromUrl);
  }, [searchParams, router, setValue]);

  const onSubmit = async (data: ResetPasswordDTO) => {
    if (!token) {
      toast.error('Token không hợp lệ');
      return;
    }

    // confirmPassword chỉ để validate ở FE, BE chỉ nhận new_password và token
    const success = await resetPassword(data);
    if (success) {
      // Redirect về login sau 2 giây
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    }
  };

  // Hiển thị loading khi chưa có token
  if (!token) {
    return (
      <div className="bg-white">
        <div className="min-h-screen flex flex-col items-center justify-center py-6 px-4">
          <div className="text-center">
            <p className="text-gray-500">Đang xác thực...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="min-h-screen flex flex-col items-center justify-center py-6 px-4">
        <div className="border border-main/40 bg-white shadow-lg rounded-lg p-6 max-w-md w-full">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="mb-8">
              <h3 className="text-gray-800 text-2xl font-bold">
                Đặt lại mật khẩu
              </h3>
              <p className="text-gray-500 text-sm mt-4 leading-relaxed">
                Nhập mật khẩu mới của bạn để hoàn tất quá trình đặt lại.
              </p>
            </div>

            {/* Hidden token field */}
            <input type="hidden" {...register('token')} />

            <div>
              <Label
                htmlFor="new_password"
                className="text-gray-800 text-base mb-2"
              >
                Mật khẩu mới
              </Label>
              <div className="relative">
                <Input
                  id="new_password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Nhập mật khẩu mới (tối thiểu 8 ký tự)"
                  {...register('new_password')}
                  className="w-full pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? (
                    <Icons.EyeClosed className="w-5 h-5" />
                  ) : (
                    <Icons.Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.new_password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.new_password.message}
                </p>
              )}
            </div>

            <div>
              <Label
                htmlFor="confirmPassword"
                className="text-gray-800 text-base mb-2"
              >
                Xác nhận mật khẩu
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Nhập lại mật khẩu mới"
                  {...register('confirmPassword')}
                  className="w-full pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showConfirmPassword ? (
                    <Icons.EyeClosed className="w-5 h-5" />
                  ) : (
                    <Icons.Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <div className="mt-8">
              <Button
                type="submit"
                disabled={loading}
                className="w-full shadow-xl py-3 px-4 text-sm tracking-wide rounded-lg text-white bg-main hover:bg-main/90"
              >
                {loading ? 'Đang xử lý...' : 'Đặt lại mật khẩu'}
              </Button>
            </div>

            <div className="text-center mt-4">
              <button
                type="button"
                onClick={() => router.push('/login')}
                className="text-main hover:underline text-sm"
              >
                Quay lại đăng nhập
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const ResetPasswordPage = () => {
  return (
    <Suspense
      fallback={
        <div className="bg-white">
          <div className="min-h-screen flex flex-col items-center justify-center py-6 px-4">
            <div className="text-center">
              <p className="text-gray-500">Đang tải...</p>
            </div>
          </div>
        </div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
};

export default ResetPasswordPage;
