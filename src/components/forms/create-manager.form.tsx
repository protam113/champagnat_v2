import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  Button,
  Input,
} from '@/src/components/ui';
import { CreateManagerFormSchema } from '@/src/types/dtos/auth/dto';
import { Eye, EyeOff } from 'lucide-react';
import React, { useState } from 'react';
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import type { z } from 'zod';

interface CreateManagerProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (e: React.FormEvent) => void;
  register: UseFormRegister<z.infer<typeof CreateManagerFormSchema>>;
  errors: FieldErrors<z.infer<typeof CreateManagerFormSchema>>;
  isPending: boolean;
}

export const CreateManager = ({
  isOpen,
  onOpenChange,
  onSubmit,
  register,
  errors,
  isPending,
}: CreateManagerProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-lg rounded-md border-gray-300 bg-white">
        <AlertDialogHeader>
          <AlertDialogTitle>Tạo quản trị viên</AlertDialogTitle>
        </AlertDialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Tên</label>
              <Input
                placeholder="First name"
                className="w-full bg-white border-gray-300"
                disabled={isPending}
                {...register('first_name')}
              />
              {errors.first_name && (
                <p className="text-xs text-red-500">
                  {errors.first_name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Họ và tên đệm
              </label>
              <Input
                placeholder="Last name"
                className="w-full bg-white border-gray-300"
                disabled={isPending}
                {...register('last_name')}
              />
              {errors.last_name && (
                <p className="text-xs text-red-500">
                  {errors.last_name.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Username *
            </label>
            <Input
              placeholder="Enter username (không chứa khoảng trắng)"
              className="w-full bg-white border-gray-300"
              disabled={isPending}
              onKeyDown={(e) => {
                if (e.key === ' ') {
                  e.preventDefault();
                }
              }}
              {...register('username')}
            />
            {errors.username && (
              <p className="text-xs text-red-500">{errors.username.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Email *</label>
            <Input
              type="email"
              placeholder="Enter email address"
              className="w-full bg-white border-gray-300"
              disabled={isPending}
              {...register('email')}
            />
            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Số Điện Thoại *
            </label>
            <Input
              type="tel"
              placeholder="Enter phone number"
              className="w-full bg-white border-gray-300"
              disabled={isPending}
              {...register('phone_number')}
            />
            {errors.phone_number && (
              <p className="text-xs text-red-500">
                {errors.phone_number.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Password *
            </label>
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                className="w-full bg-white border-gray-300 pr-10"
                disabled={isPending}
                {...register('password')}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Nhập lại Password *
            </label>
            <div className="relative">
              <Input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm password"
                className="w-full bg-white border-gray-300 pr-10"
                disabled={isPending}
                {...register('confirmPassword')}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-xs text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <div className="flex gap-2 pt-4">
            <AlertDialogCancel
              className="flex-1 border-gray-300 border"
              type="button"
            >
              Cancel
            </AlertDialogCancel>
            <Button
              type="submit"
              className="flex-1 bg-main text-white border-gray-300 hover:bg-main-700"
              disabled={isPending}
            >
              {isPending ? 'Đang Tạo...' : 'Xác Nhận'}
            </Button>
          </div>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
};
