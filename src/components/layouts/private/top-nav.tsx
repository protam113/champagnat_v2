'use client';

import { ChevronDown, Earth, User } from 'lucide-react';

import { Icons } from '@/src/assets/icons';
import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/src/components/ui';
import { useAuthStore } from '@/src/store';
import { useRouter } from 'next/navigation';
import { UserAvatar } from '../../design/avatar.design';

export default function TopNav() {
  const { logout, userInfo } = useAuthStore();
  const router = useRouter();

  return (
    <div className="flex items-center justify-between h-full px-4 lg:px-6 border-gray-300">
      <div className="flex items-center space-x-4 w-full max-w-md"></div>

      <div className="flex items-center space-x-2">
        {/* Mobile Search */}

        <div className="flex items-center space-x-2 bg-white rounded-md">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center space-x-3 p-2"
              >
                <div className="text-right">
                  <span className="font-bold text-sm block">
                    {userInfo?.first_name} {userInfo?.last_name}
                  </span>
                  <Badge className="bg-green-200 text-green-600 rounded-md text-xs">
                    {userInfo?.role}
                  </Badge>
                </div>
                <UserAvatar url={userInfo?.avatar?.url || '/logo_c.svg'} />
                <ChevronDown className="hidden lg:block h-4 w-4 text-gray-500" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-56 bg-white border border-gray-200 rounded-md space-y-2 p-4"
            >
              <DropdownMenuLabel className="text-black">
                Tài Khoản
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="h bg-gray-400 " />
              <DropdownMenuItem
                onClick={() => router.push('/portal/profile')}
                className="hover:text-primary-800 hover:font-bold h-8 text-gray-800"
              >
                <User className="mr-2 h-4 w-4" />
                Hồ Sơ
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => router.push('/')}
                className="hover:text-primary-800 hover:font-bold h-8 text-gray-800"
              >
                <Earth className="mr-2 h-4 w-4" />
                Về Trang Chủ
              </DropdownMenuItem>

              {['admin'].includes(userInfo?.role || '') && (
                <>
                  <DropdownMenuSeparator className="h bg-gray-400" />
                  <DropdownMenuItem
                    onClick={() => router.push('/portal/about')}
                    className="hover:text-primary-800 hover:font-bold h-8 text-gray-800"
                  >
                    <Icons.BadgeInfo className="mr-2 h-4 w-4" />
                    Website
                  </DropdownMenuItem>
                </>
              )}

              <DropdownMenuSeparator className="h bg-gray-400" />
              <DropdownMenuItem
                className="hover:text-primary-800 hover:font-bold   h-8 text-center text-gray-800"
                onClick={logout}
              >
                <Icons.LogOut />
                Đăng xuất
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
