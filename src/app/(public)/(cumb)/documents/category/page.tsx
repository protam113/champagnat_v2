'use client';

import Loading from '@/src/components/loading/loading';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function NewsPage() {
  const router = useRouter();

  useEffect(() => {
    // Tự động quay lại trang trước đó
    router.back();
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Loading />
    </div>
  );
}
