import React, { forwardRef } from 'react';
import styles from './Badge.module.scss';

export interface BadgeProps {
  variant?:
    | 'default'
    | 'primary'
    | 'secondary'
    | 'success'
    | 'warning'
    | 'error'
    | 'dot';
  size?: 'sm' | 'md';
  children?: React.ReactNode;
  className?: string;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    { variant = 'default', size = 'md', children, className = '', ...props },
    ref
  ) => {
    const classes = `${styles.badge} ${styles[variant]} ${styles[size]} ${className}`;

    if (variant === 'dot') {
      return <span ref={ref} className={classes} {...props} />;
    }

    return (
      <span ref={ref} className={classes} {...props}>
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
