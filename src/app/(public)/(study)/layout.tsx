'use client';

import { LoadingSpin } from '@/src/components/loading';
import { useAuthStore } from '@/src/store';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';

type AuthStatus = 'checking' | 'authorized' | 'unauthorized';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { verifyAndRefreshAuth } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [authStatus, setAuthStatus] = useState<AuthStatus>('checking');

  useEffect(() => {
    if (authStatus === 'authorized') {
      console.warn('[SUCCESS] Already authorized, skipping auth check');
      return;
    }

    let isMounted = true;

    const verifyAuth = async () => {
      try {
        const success = await verifyAndRefreshAuth();
        if (!isMounted) return;

        if (success) {
          setAuthStatus('authorized');
        } else {
          setAuthStatus('unauthorized');

          const currentAuth = useAuthStore.getState().isAuthenticated;

          if (currentAuth) {
            toast.error('Bạn không có quyền truy cập trang này.');
            router.back();
          } else {
            const redirectUrl = `/login?from=${encodeURIComponent(pathname)}`;
            router.replace(redirectUrl);
          }
        }
      } catch (error) {
        console.error('[ERROR] Authentication check failed:', error);
        if (isMounted) {
          setAuthStatus('unauthorized');
          router.replace(`/login?from=${encodeURIComponent(pathname)}`);
        }
      }
    };

    verifyAuth();

    return () => {
      isMounted = false;
    };
  }, [verifyAndRefreshAuth, router, pathname]);

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      if (document.head.contains(meta)) {
        document.head.removeChild(meta);
      }
    };
  }, []);

  if (authStatus !== 'authorized') {
    return (
      <div className="min-h-screen  bg-main flex items-center justify-center">
        <LoadingSpin className="text-white" />
      </div>
    );
  }

  return (
    <>
      <div>
        <section className="p-4">{children}</section>
      </div>
    </>
  );
}
