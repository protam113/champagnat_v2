'use client';

import { useAuthStore } from '@/src/store/store';
import { useEffect } from 'react';
import { logDebug } from '../../utils/logger';

export function AuthInitializer() {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  useEffect(() => {
    logDebug('Initializing auth on app startup...');
    initializeAuth();
  }, [initializeAuth]);

  return null;
}
