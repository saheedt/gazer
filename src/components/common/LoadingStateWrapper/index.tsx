import { ReactNode, forwardRef } from 'react';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import styles from './LoadingStateWrapper.module.scss';

interface LoadingStateWrapperProps
  extends React.HTMLAttributes<HTMLDivElement> {
  isLoading: boolean;
  error?: Error | null;
  isEmpty?: boolean;
  isInitialLoad?: boolean;
  children: ReactNode;
  loadingComponent?: ReactNode;
  errorComponent?: ReactNode;
  emptyComponent?: ReactNode;
  skeletonCount?: number;
  onRetry?: () => void;
}

export const LoadingStateWrapper = forwardRef<
  HTMLDivElement,
  LoadingStateWrapperProps
>(
  (
    {
      isLoading,
      error,
      isEmpty = false,
      isInitialLoad = false,
      children,
      loadingComponent,
      errorComponent,
      emptyComponent,
      skeletonCount = 6,
      onRetry,
      className = '',
      ...props
    },
    ref
  ) => {
    if (isLoading && isInitialLoad) {
      return (
        <div
          ref={ref}
          className={`${styles.wrapper} ${className}`}
          aria-live="polite"
          aria-busy="true"
          {...props}
        >
          {loadingComponent || <LoadingSkeleton count={skeletonCount} />}
        </div>
      );
    }

    if (error) {
      return (
        <div ref={ref} className={`${styles.wrapper} ${className}`} {...props}>
          {errorComponent || (
            <ErrorMessage
              title="Something went wrong"
              message={error.message}
              onRetry={onRetry}
            />
          )}
        </div>
      );
    }

    if (isEmpty && !isLoading) {
      return (
        <div
          ref={ref}
          className={`${styles.wrapper} ${className}`}
          role="status"
          {...props}
        >
          {emptyComponent || (
            <div className={styles.empty}>
              <h3>No items found</h3>
              <p>Try adjusting your filters or check back later.</p>
            </div>
          )}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={className}
        aria-live="polite"
        aria-busy={isLoading ? 'true' : 'false'}
        {...props}
      >
        {children}
      </div>
    );
  }
);
