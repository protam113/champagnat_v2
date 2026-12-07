'use client';

import { SelectedQueueProvider } from '@/src/contexts/use-selected-queue.context';

export default function QueueLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SelectedQueueProvider>{children}</SelectedQueueProvider>;
}
