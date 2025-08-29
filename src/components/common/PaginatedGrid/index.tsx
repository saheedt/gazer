import { ReactNode, forwardRef } from 'react';
import styles from './PaginatedGrid.module.scss';

interface PaginatedGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const PaginatedGrid = forwardRef<HTMLDivElement, PaginatedGridProps>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <div ref={ref} className={`${styles.grid} ${className}`} {...props}>
        {children}
      </div>
    );
  }
);

PaginatedGrid.displayName = 'PaginatedGrid';
