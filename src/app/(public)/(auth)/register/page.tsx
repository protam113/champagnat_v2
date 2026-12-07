'use client';

import { CustomImage } from '@/src/components/design/image.component';
import { useAuthStore } from '@/src/store/store';
import {
  CreateManagerDto,
  CreateManagerFormSchema,
} from '@/src/types/dtos/auth/dto';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

const RegisterPage = () => {
  const { register: registerUser, loading } = useAuthStore();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const registerForm = useForm<CreateManagerDto>({
    resolver: zodResolver(CreateManagerFormSchema),
    defaultValues: {
      username: '',
      email: '',
      first_name: '',
      last_name: '',
      password: '',
      confirmPassword: '',
      phone_number: '',
    },
  });

  const handleRegister = async (data: CreateManagerDto) => {
    const success = await registerUser(data);
    if (success) {
      registerForm.reset();
      router.push('/login');
    }
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow numeric characters
    const numericValue = value.replace(/[^0-9]/g, '');
    registerForm.setValue('phone_number', numericValue);
  };
  return (
    <div className="min-h-full flex items-center justify-center pt-10">
      <div className="w-full max-w-2xl border border-main/40 bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-center mb-6">
          <CustomImage src="/logo.png" alt="logo" height={80} width={130} />
        </div>
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Đăng ký tài khoản
        </h2>
        <form onSubmit={registerForm.handleSubmit(handleRegister)}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label
                htmlFor="first_name"
                className="block text-sm text-gray-600 mb-1"
              >
                Tên:
              </label>
              <input
                type="text"
                id="first_name"
                {...registerForm.register('first_name')}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-indigo-300"
                placeholder="Nhập tên của bạn"
              />
              {registerForm.formState.errors.first_name && (
                <p className="text-red-500 text-xs mt-1">
                  {registerForm.formState.errors.first_name.message}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="last_name"
                className="block text-sm text-gray-600 mb-1"
              >
                Họ:
              </label>
              <input
                type="text"
                id="last_name"
                {...registerForm.register('last_name')}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-indigo-300"
                placeholder="Nhập họ của bạn"
              />
              {registerForm.formState.errors.last_name && (
                <p className="text-red-500 text-xs mt-1">
                  {registerForm.formState.errors.last_name.message}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm text-gray-600 mb-1"
              >
                Email:
              </label>
              <input
                type="email"
                id="email"
                {...registerForm.register('email')}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-indigo-300"
                placeholder="Nhập email của bạn"
              />
              {registerForm.formState.errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {registerForm.formState.errors.email.message}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="username"
                className="block text-sm text-gray-600 mb-1"
              >
                Tên đăng nhập:
              </label>
              <input
                type="text"
                id="username"
                {...registerForm.register('username')}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-indigo-300"
                placeholder="Nhập tên đăng nhập"
              />
              {registerForm.formState.errors.username && (
                <p className="text-red-500 text-xs mt-1">
                  {registerForm.formState.errors.username.message}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="phone_number"
                className="block text-sm text-gray-600 mb-1"
              >
                Số điện thoại:
              </label>
              <input
                type="tel"
                id="phone_number"
                {...registerForm.register('phone_number')}
                onChange={handlePhoneNumberChange}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-indigo-300"
                placeholder="Nhập số điện thoại (chỉ số)"
                inputMode="numeric"
                pattern="[0-9]*"
              />
              {registerForm.formState.errors.phone_number && (
                <p className="text-red-500 text-xs mt-1">
                  {registerForm.formState.errors.phone_number.message}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm text-gray-600 mb-1"
              >
                Mật khẩu:
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  {...registerForm.register('password')}
                  className="w-full px-3 py-2 pr-10 border rounded-md focus:outline-none focus:ring focus:ring-indigo-300"
                  placeholder="Nhập mật khẩu"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </button>
              </div>
              {registerForm.formState.errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {registerForm.formState.errors.password.message}
                </p>
              )}
            </div>
          </div>
          <div className="mb-6">
            <label
              htmlFor="confirmPassword"
              className="block text-sm text-gray-600 mb-1"
            >
              Xác nhận mật khẩu:
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                {...registerForm.register('confirmPassword')}
                className="w-full px-3 py-2 pr-10 border rounded-md focus:outline-none focus:ring focus:ring-indigo-300"
                placeholder="Nhập lại mật khẩu"
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4 text-gray-400" />
                ) : (
                  <Eye className="h-4 w-4 text-gray-400" />
                )}
              </button>
            </div>
            {registerForm.formState.errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">
                {registerForm.formState.errors.confirmPassword.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="w-full bg-primary-500 text-white py-2 rounded-md hover:bg-primary-600 transition duration-200"
            disabled={loading}
          >
            {loading ? 'Đang xử lý...' : 'Đăng ký'}
          </button>
        </form>
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Đã có tài khoản?{' '}
            <Link href="/login" className="text-indigo-500 hover:underline">
              Đăng nhập ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
