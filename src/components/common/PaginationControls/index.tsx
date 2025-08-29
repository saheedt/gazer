import { forwardRef, MouseEventHandler, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { usePagination } from '@/providers/PaginationProvider';
import { formatNumber } from '@/utils/format';
import { UI } from '@/constants';
import styles from './PaginationControls.module.scss';

interface PaginationControlsProps extends React.HTMLAttributes<HTMLElement> {
  isLoading?: boolean;
}

export const PaginationControls = forwardRef<
  HTMLElement,
  PaginationControlsProps
>(({ isLoading = false, className = '', ...props }, ref) => {
  const {
    currentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    goToNextPage,
    goToPreviousPage,
    hasNextPage,
    hasPreviousPage,
  } = usePagination();

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const goNext: MouseEventHandler<HTMLButtonElement> = useCallback(
    event => {
      event.preventDefault();
      goToNextPage();
    },
    [goToNextPage]
  );
  const goBack: MouseEventHandler<HTMLButtonElement> = useCallback(
    event => {
      event.preventDefault();
      goToPreviousPage();
    },
    [goToPreviousPage]
  );

  return (
    <nav
      ref={ref}
      className={`${styles.container} ${className}`}
      aria-label="Pagination navigation"
      {...props}
    >
      <div className={styles.info} aria-live="polite">
        <span className={styles.range}>
          {formatNumber(startItem)}-{formatNumber(endItem)} of{' '}
          {formatNumber(totalItems)}
        </span>
        <span className={styles.page}>
          Page {currentPage} of {totalPages}
        </span>
      </div>

      <div className={styles.controls}>
        <Button
          variant="secondary"
          onClick={goBack}
          disabled={!hasPreviousPage || isLoading}
          icon={<ChevronLeft size={UI.ICON_SIZES.MD} />}
          aria-label={`Go to previous page (page ${currentPage - 1})`}
        >
          Previous
        </Button>

        <Button
          variant="secondary"
          onClick={goNext}
          disabled={!hasNextPage || isLoading}
          aria-label={`Go to next page (page ${currentPage + 1})`}
        >
          Next
          <ChevronRight size={UI.ICON_SIZES.MD} />
        </Button>
      </div>
    </nav>
  );
});

PaginationControls.displayName = 'PaginationControls';
