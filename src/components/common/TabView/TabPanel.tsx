import { forwardRef, HTMLAttributes, ReactNode } from 'react';
import { useTabContext } from './TabContext';
import styles from './TabView.module.scss';

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  id: string;
  children: ReactNode;
}

export const TabPanel = forwardRef<HTMLDivElement, TabPanelProps>(
  ({ id, children, className = '', ...props }, ref) => {
    const { activeTab } = useTabContext();
    const isActive = activeTab === id;

    if (!isActive) return null;

    return (
      <div
        ref={ref}
        className={`${styles.tabPanel} ${className}`}
        role="tabpanel"
        aria-labelledby={`tab-${id}`}
        id={`panel-${id}`}
        tabIndex={-1}
        {...props}
      >
        {children}
      </div>
    );
  }
);

TabPanel.displayName = 'TabPanel';
