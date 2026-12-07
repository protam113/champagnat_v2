'use client';

import { ScrollToTopButton } from '@/src/components/button';
import { PublicLayout } from '@/src/components/layouts';
import React from 'react';

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <PublicLayout>
        <section>{children}</section>
        <ScrollToTopButton />
      </PublicLayout>
    </div>
  );
}
