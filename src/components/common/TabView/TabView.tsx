import { useState, ReactNode, HTMLAttributes, forwardRef } from 'react';
import { TabContext, TabContextType } from './TabContext';
import { delayedFocus } from '@/utils/delays';
import styles from './TabView.module.scss';

export interface TabViewProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  defaultTab: string;
  onTabChange?: (tabId: string) => void;
}

export const TabView = forwardRef<HTMLDivElement, TabViewProps>(
  ({ children, defaultTab, onTabChange, className = '', ...props }, ref) => {
    const [activeTab, setActiveTab] = useState(defaultTab);

    const handleTabChange = (tabId: string) => {
      setActiveTab(tabId);
      onTabChange?.(tabId);

      delayedFocus(() => {
        const panel = document.getElementById(`panel-${tabId}`);
        if (panel) {
          panel.focus();
        }
      });
    };

    const contextValue: TabContextType = {
      activeTab,
      setActiveTab: handleTabChange,
    };

    return (
      <TabContext.Provider value={contextValue}>
        <div ref={ref} className={`${styles.tabView} ${className}`} {...props}>
          {children}
        </div>
      </TabContext.Provider>
    );
  }
);

TabView.displayName = 'TabView';
