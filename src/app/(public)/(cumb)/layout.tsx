'use client';

import Breadcrumb from '@/src/components/cards/breadcumb.card';
import React from 'react';

export default function CumbLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section>
      <div className="mb-2 mt-4 text-center">
        <Breadcrumb />
      </div>
      <main>{children}</main>
    </section>
  );
}
