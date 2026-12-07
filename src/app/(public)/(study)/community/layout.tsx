'use client';

import { SelectedCommunityProvider } from '@/src/contexts/use-selected-community.context';
import { Suspense } from 'react';

export default function CommuintyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <SelectedCommunityProvider>{children}</SelectedCommunityProvider>
    </Suspense>
  );
}
