import { forwardRef, HTMLAttributes, ReactNode } from 'react';
import styles from './Card.module.scss';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hoverable?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      hoverable = false,
      className = '',
      ...props
    },
    ref
  ) => {
    const cardClasses = [styles.card, hoverable && styles.hoverable, className]
      .filter(Boolean)
      .join(' ');

    return (
      <article ref={ref} className={cardClasses} {...props}>
        {children}
      </article>
    );
  }
);

Card.displayName = 'Card';
