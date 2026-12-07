'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';

export interface SelectedQueueContextProps {
  queueId: string | null;
  setQueueId: Dispatch<SetStateAction<string | null>>;
  clearSelectedQueue: () => void;
}

const SelectedQueueContext = createContext<
  SelectedQueueContextProps | undefined
>(undefined);

const SELECTED_QUEUE_PARAM = 'queue';

interface SelectedQueueProviderProps {
  children: ReactNode;
}

export function SelectedQueueProvider({
  children,
}: SelectedQueueProviderProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  // Initialize from URL param
  const initialQueueId = searchParams.get(SELECTED_QUEUE_PARAM);
  const [queueId, setQueueId] = useState<string | null>(initialQueueId);

  const isFirstRender = useRef(true);
  const isUpdatingUrl = useRef(false);

  // Sync URL to state (when user navigates back/forward)
  useEffect(() => {
    if (isUpdatingUrl.current) {
      isUpdatingUrl.current = false;
      return;
    }

    const urlQueueId = searchParams.get(SELECTED_QUEUE_PARAM);
    if (urlQueueId !== queueId) {
      setQueueId(urlQueueId);
    }
  }, [searchParams]);

  // Sync state to URL (when user clicks on row)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const currentUrlQueueId = searchParams.get(SELECTED_QUEUE_PARAM);

    if (queueId === currentUrlQueueId) {
      return;
    }

    isUpdatingUrl.current = true;

    const params = new URLSearchParams(searchParams.toString());

    if (queueId) {
      params.set(SELECTED_QUEUE_PARAM, queueId);
    } else {
      params.delete(SELECTED_QUEUE_PARAM);
    }

    const newUrl = params.toString()
      ? `${pathname}?${params.toString()}`
      : pathname;

    router.replace(newUrl, { scroll: false });
  }, [queueId, pathname, router]);

  const clearSelectedQueue = useCallback(() => {
    setQueueId(null);
  }, []);

  const contextValue: SelectedQueueContextProps = {
    queueId,
    setQueueId,
    clearSelectedQueue,
  };

  return (
    <SelectedQueueContext.Provider value={contextValue}>
      {children}
    </SelectedQueueContext.Provider>
  );
}

export function useSelectedQueueContext(): SelectedQueueContextProps {
  const context = useContext(SelectedQueueContext);

  if (context === undefined) {
    throw new Error(
      'useSelectedQueueContext must be used within a SelectedQueueProvider'
    );
  }

  return context;
}

export { SelectedQueueContext };
