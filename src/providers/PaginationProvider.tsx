import {
  ReactNode,
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
} from 'react';
import { UI } from '@/constants';

interface PaginationContextType {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems: number;
  goToPage: (page: number, shouldScroll?: boolean) => void;
  goToNextPage: (shouldScroll?: boolean) => void;
  goToPreviousPage: (shouldScroll?: boolean) => void;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  contentRef: React.RefObject<HTMLDivElement | null>;
  scrollToTop: () => void;
  shouldScrollAfterLoad: boolean;
  setShouldScrollAfterLoad: (should: boolean) => void;
}

const PaginationContext = createContext<PaginationContextType | undefined>(
  undefined
);

interface PaginationProviderProps {
  children: ReactNode;
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  maxPages?: number;
}

export function PaginationProvider({
  children,
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
  maxPages = Infinity,
}: PaginationProviderProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [shouldScrollAfterLoad, setShouldScrollAfterLoad] = useState(false);
  const totalPages = Math.min(Math.ceil(totalItems / itemsPerPage), maxPages);
  const hasNextPage = currentPage < totalPages;
  const hasPreviousPage = currentPage > 1;

  const scrollToTop = useCallback(() => {
    if (contentRef.current) {
      contentRef.current.scrollIntoView({
        behavior: UI.ANIMATION.SCROLL_BEHAVIOR,
        block: UI.ANIMATION.SCROLL_BLOCK,
      });
    }
  }, []);

  const goToPage = useCallback(
    (page: number, shouldScroll: boolean = true) => {
      if (page >= 1 && page <= totalPages) {
        setShouldScrollAfterLoad(shouldScroll);
        onPageChange(page);
      }
    },
    [totalPages, onPageChange]
  );

  const goToNextPage = useCallback(
    (shouldScroll: boolean = true) => {
      if (hasNextPage) {
        goToPage(currentPage + 1, shouldScroll);
      }
    },
    [hasNextPage, currentPage, goToPage]
  );

  const goToPreviousPage = useCallback(
    (shouldScroll: boolean = true) => {
      if (hasPreviousPage) {
        goToPage(currentPage - 1, shouldScroll);
      }
    },
    [hasPreviousPage, currentPage, goToPage]
  );

  const contextValue: PaginationContextType = {
    currentPage,
    totalPages,
    itemsPerPage,
    totalItems,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    hasNextPage,
    hasPreviousPage,
    contentRef,
    scrollToTop,
    shouldScrollAfterLoad,
    setShouldScrollAfterLoad,
  };

  return (
    <PaginationContext.Provider value={contextValue}>
      {children}
    </PaginationContext.Provider>
  );
}

export function usePagination() {
  const context = useContext(PaginationContext);
  if (context === undefined) {
    throw new Error('usePagination must be used within a PaginationProvider');
  }
  return context;
}
