import { forwardRef, ButtonHTMLAttributes, ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { useTabContext } from './TabContext';
import styles from './TabView.module.scss';

export interface TabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  id: string;
  children: ReactNode;
  icon?: ReactNode;
  badge?: ReactNode;
}

export const Tab = forwardRef<HTMLButtonElement, TabProps>(
  ({ id, children, icon, badge, className = '', ...props }, ref) => {
    const { activeTab, setActiveTab } = useTabContext();
    const isActive = activeTab === id;

    return (
      <Button
        ref={ref}
        variant="ghost"
        size="md"
        onClick={() => setActiveTab(id)}
        className={`${styles.tab} ${
          isActive ? styles.active : ''
        } ${className}`}
        aria-pressed={isActive}
        aria-controls={`panel-${id}`}
        id={`tab-${id}`}
        role="tab"
        aria-selected={isActive}
        {...props}
      >
        {icon && <span className={styles.icon}>{icon}</span>}
        <span className={styles.label}>{children}</span>
        {badge && <span className={styles.badge}>{badge}</span>}
      </Button>
    );
  }
);

Tab.displayName = 'Tab';
