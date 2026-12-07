'use client';

import { DefaultLayoutProps } from '@/src/types';
import React from 'react';
import { SidebarInset, SidebarProvider } from '../../ui';
import { AppSidebar } from './sidebar';
import TopNav from './top-nav';

const AdminLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
  return (
    <SidebarProvider style={{} as React.CSSProperties}>
      <AppSidebar />
      <SidebarInset>
        <header className="h-16 shrink-0">
          <TopNav />
        </header>

        <main className="flex-1" style={{ backgroundColor: '#f8fafc' }}>
          <div>{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default AdminLayout;
