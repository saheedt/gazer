import { forwardRef } from 'react';
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from '@/components/ui/Card';
import { generateListKey } from '@/utils/id';
import styles from './LoadingSkeleton.module.scss';

interface LoadingSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
}

export const LoadingSkeleton = forwardRef<HTMLDivElement, LoadingSkeletonProps>(
  ({ count = 6, className = '', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`${styles.container} ${className}`}
        role="status"
        aria-label="Loading repositories"
        {...props}
      >
        {Array.from({ length: count }).map(() => (
          <Card
            key={generateListKey('skeleton')}
            className={styles.card}
            aria-hidden="true"
          >
            <CardHeader className={styles.header}>
              <div className={styles.avatar} />
              <div className={styles.info}>
                <div className={styles.title} />
                <div className={styles.subtitle} />
              </div>
            </CardHeader>
            <CardContent>
              <div className={styles.description} />
            </CardContent>
            <CardFooter className={styles.footer}>
              <div className={styles.tag} />
              <div className={styles.tag} />
              <div className={styles.stats} />
            </CardFooter>
          </Card>
        ))}
        <span className="sr-only">Loading, please wait...</span>
      </div>
    );
  }
);
