'use client';

import { LoadingSpin } from '@/src/components/loading';
import { SelectedQueueProvider } from '@/src/contexts';
import { useAuthStore } from '@/src/store';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export default function AuthProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userInfo, loading, isAuthenticated } = useAuthStore();
  const [authChecked, setAuthChecked] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let isMounted = true;

    const verifyAuth = async () => {
      try {
        if (isMounted) setAuthChecked(true);
      } catch (error) {
        console.error('Authentication check failed:', error);
        if (isMounted) setAuthChecked(true);
      }
    };

    verifyAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (authChecked) {
      if (!isAuthenticated || userInfo?.role !== 'admin') {
        toast.error('Bạn không có quyền truy cập trang này!');
        router.replace('/portal');
      }
    }
  }, [authChecked, isAuthenticated, userInfo, router]);

  if (!authChecked || loading) {
    return (
      <div className="min-h-screen  bg-main flex items-center justify-center">
        <LoadingSpin className="text-white" />
      </div>
    );
  }

  return isAuthenticated && userInfo?.role === 'admin' ? (
    <>
      <div>
        <SelectedQueueProvider>{children}</SelectedQueueProvider>
      </div>
    </>
  ) : null;
  //   return (
  //     <div>
  //       <UserLayout>
  //         {children}
  //         <ScrollToTopButton />
  //       </UserLayout>
  //     </div>
  //   );
}
