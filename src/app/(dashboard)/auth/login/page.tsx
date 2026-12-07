'use client';

import { Icons } from '@/src/assets/icons';
import { CustomImage } from '@/src/components/design/image.component';
import { Input } from '@/src/components/ui';
import { Button } from '@/src/components/ui/button';
import { useAuthStore } from '@/src/store';
import { loginFormSchema } from '@/src/types/dtos/auth/dto';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';

export default function LoginPage() {
  const { login, loading } = useAuthStore();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (values: z.infer<typeof loginFormSchema>) => {
    const { username, password } = values;

    if (password.length < 8) {
      setError('password', {
        type: 'manual',
        message: 'Password must be at least 8 characters.',
      });
      return;
    }

    try {
      const result = await login(username, password);

      if (result) {
        // Redirect to admin dashboard
        window.location.href = '/portal';
      } else {
        // Only show error if not 2FA (2FA returns false but is not an error)
        setError('root', {
          type: 'manual',
          message: 'Tên người dùng hoặc mật khẩu không hợp lệ',
        });
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('root', {
        type: 'manual',
        message: 'Đăng nhập không thành công. Vui lòng thử lại..',
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isSubmitting && !loading) {
      e.preventDefault();

      handleSubmit(onSubmit)();
    }
  };

  return (
    <div className="bg-primary-900">
      <div className="min-h-screen flex flex-col items-center justify-center py-6 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 max-w-6xl w-full">
          <div className="flex items-center justify-center order-2 lg:order-1">
            <CustomImage
              src="/logo.svg"
              className="w-full h-auto max-w-[300px] object-contain"
              alt="Logo"
              width={300}
              height={300}
            />
          </div>
          <div className="border border-gray-300 bg-white rounded-lg p-6 w-full max-w-md mx-auto order-1 lg:order-2">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
              onKeyDown={handleKeyDown}
            >
              <div className="mb-8">
                <h3 className="text-gray-800 text-3xl font-bold">Đăng nhập</h3>
                <p className="text-gray-500 text-sm mt-4 leading-relaxed">
                  Đăng nhập vào tài khoản của bạn để sử dụng các tính năng
                  dashboard
                </p>
              </div>

              <div>
                <label className="text-gray-800 text-sm mb-2 block">
                  User name
                </label>
                <Input
                  id="username"
                  placeholder="Nhập tên đăng nhập"
                  className={`w-full p-2 border border-gray-300 bg-white h-14 ${
                    isSubmitting
                      ? 'opacity-50 cursor-not-allowed animate-pulse'
                      : ''
                  }`}
                  disabled={isSubmitting}
                  {...register('username')}
                />
                {errors.username && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div className="relative">
                <label className="text-gray-800 text-sm mb-2 block">
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Nhập mật khẩu"
                    className={`w-full p-2 pr-12 bg-white border border-gray-300 h-14 ${
                      isSubmitting
                        ? 'opacity-50 cursor-not-allowed animate-pulse'
                        : ''
                    }`}
                    disabled={isSubmitting}
                    {...register('password')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isSubmitting}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 ${
                      isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    {showPassword ? (
                      <Icons.EyeClosed className="w-5 h-5" />
                    ) : (
                      <Icons.Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-sm">
                  <a
                    href="/auth/forgot_password"
                    className="text-blue-600 hover:underline font-semibold"
                  >
                    Quên mật khẩu?
                  </a>
                </div>
              </div>

              {errors.root && (
                <p className="text-red-500 text-sm text-center">
                  {errors.root.message}
                </p>
              )}

              <div className="mt-8">
                <Button
                  type="submit"
                  className={`w-full font-bold h-[60px] text-xl bg-main hover:bg-primary-600 text-white ${
                    isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Logging in...
                    </span>
                  ) : (
                    'Đăng Nhập'
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
