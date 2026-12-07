'use client';

import { Button, Input, Label } from '@/src/components/ui';
import { useAuthStore } from '@/src/store/store';
import { ForgotPasswordDTO, ForgotSchema } from '@/src/types/dtos/auth/dto';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';

const ForgotPasswordPage = () => {
  const router = useRouter();
  const { forgotPassword, loading } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordDTO>({
    resolver: zodResolver(ForgotSchema),
  });

  const onSubmit = async (data: ForgotPasswordDTO) => {
    const success = await forgotPassword(data);
    if (success) {
      // Redirect về login sau 3 giây
      setTimeout(() => {
        router.push('/login');
      }, 3000);
    }
  };

  return (
    <div className="bg-white">
      <div className="min-h-screen flex flex-col items-center justify-center py-6 px-4">
        <div className="border border-main/40 bg-white shadow-lg rounded-lg p-6 max-w-md w-full">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="mb-8">
              <h3 className="text-gray-800 text-2xl font-bold">
                Quên mật khẩu?
              </h3>
              <p className="text-gray-500 text-sm mt-4 leading-relaxed">
                Nhập địa chỉ email của bạn và chúng tôi sẽ gửi cho bạn link để
                đặt lại mật khẩu.
              </p>
            </div>

            <div>
              <Label htmlFor="email" className="text-gray-800 text-base mb-2">
                Địa chỉ Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Nhập địa chỉ email"
                {...register('email')}
                className="w-full"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="mt-8">
              <Button
                type="submit"
                disabled={loading}
                className="w-full shadow-xl py-3 px-4 text-sm tracking-wide rounded-lg text-white bg-main hover:bg-main/90"
              >
                {loading ? 'Đang gửi...' : 'Gửi email khôi phục'}
              </Button>
            </div>

            <div className="text-center mt-4">
              <button
                type="button"
                onClick={() => router.push('/auth/login')}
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

export default ForgotPasswordPage;
