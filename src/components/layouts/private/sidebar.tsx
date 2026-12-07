'use client';

import * as React from 'react';
import {
  Separator,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '../../ui';

import { Icons } from '@/src/assets/icons';
import { adminData } from '@/src/libs/routes/navigation.route';
import { useAuthStore } from '@/src/store';
import { NavChild } from './sidebar/nav-child';
import { NavMain } from './sidebar/nav-main';
import { NavAuth } from './sidebar/nav-user';

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const userInfo = useAuthStore((state) => state.userInfo);
  const { logout } = useAuthStore();
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader />

      <SidebarContent>
        <Separator className="mx-2 h-px bg-gray-500" />
        <NavMain items={adminData.navMain} />
        {['admin'].includes(userInfo?.role || '') && (
          <>
            <NavAuth items={adminData.navAuth} />
            <NavChild items={adminData.navUser} />
          </>
        )}
        <NavChild items={adminData.navMonastery} />
        <NavMain items={adminData.navHistory} />
        <NavChild items={adminData.navBlog} />
        <NavChild items={adminData.navNews} />
        <NavChild items={adminData.navDocument} />
        <NavChild items={adminData.navMission} />
        <NavChild items={adminData.navMessage} />
        <NavChild items={adminData.navCharity} />
        <NavMain items={adminData.navGallery} />
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenuItem>
          <SidebarMenuButton
            onClick={logout}
            className="rounded-md"
            tooltip="Đăng Xuất"
          >
            <Icons.LogOut />
            <span>Đăng Xuất</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
