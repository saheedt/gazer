import React from 'react';
import styles from './IconButton.module.scss';

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'ghost' | 'danger' | 'primary';
  size?: 'sm' | 'md' | 'lg';
  icon: React.ReactNode;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  variant = 'default',
  size = 'md',
  icon,
  className = '',
  as = 'button',
  href,
  target,
  rel,
  ...props
}) => {
  const classes = `${styles.iconButton} ${styles[variant]} ${styles[size]} ${className}`;

  if (as === 'a') {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {icon}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {icon}
    </button>
  );
};

IconButton.displayName = 'IconButton';
