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

export interface SelectedCommunityContextProps {
  communityId: string | null;
  setCommunityId: Dispatch<SetStateAction<string | null>>;
  clearSelectedCommunity: () => void;
}

const SelectedCommunityContext = createContext<
  SelectedCommunityContextProps | undefined
>(undefined);

const SELECTED_COMMUNITY_PARAM = 'cong-doan';

interface SelectedCommunityProviderProps {
  children: ReactNode;
}

export function SelectedCommunityProvider({
  children,
}: SelectedCommunityProviderProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  // Initialize from URL param
  const initialCommunityId = searchParams.get(SELECTED_COMMUNITY_PARAM);
  const [communityId, setCommunityId] = useState<string | null>(
    initialCommunityId
  );

  const isFirstRender = useRef(true);

  // Sync state to URL
  const searchParamsString = searchParams.toString();

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const params = new URLSearchParams(searchParamsString);
    const currentUrlCommunityId = params.get(SELECTED_COMMUNITY_PARAM);

    if (communityId === currentUrlCommunityId) {
      return;
    }

    if (communityId) {
      params.set(SELECTED_COMMUNITY_PARAM, communityId);
    } else {
      params.delete(SELECTED_COMMUNITY_PARAM);
    }

    const newUrl = params.toString()
      ? `${pathname}?${params.toString()}`
      : pathname;

    router.replace(newUrl, { scroll: false });
  }, [communityId, pathname, router, searchParamsString]);

  const clearSelectedCommunity = useCallback(() => {
    setCommunityId(null);
  }, []);

  const contextValue: SelectedCommunityContextProps = {
    communityId,
    setCommunityId,
    clearSelectedCommunity,
  };

  return (
    <SelectedCommunityContext.Provider value={contextValue}>
      {children}
    </SelectedCommunityContext.Provider>
  );
}

export function useSelectedCommunityContext(): SelectedCommunityContextProps {
  const context = useContext(SelectedCommunityContext);

  if (context === undefined) {
    throw new Error(
      'useSelectedUserContext must be used within a SelectedUserProvider'
    );
  }

  return context;
}

export { SelectedCommunityContext };
