import { forwardRef, HTMLAttributes, ReactNode } from 'react';
import { useTabContext } from './TabContext';
import { delayedFocus } from '@/utils/delays';
import styles from './TabView.module.scss';

export interface TabListProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const TabList = forwardRef<HTMLDivElement, TabListProps>(
  ({ children, className = '', ...props }, ref) => {
    const { setActiveTab } = useTabContext();

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      const allTabs = event.currentTarget.querySelectorAll(
        '[role="tab"]'
      ) as NodeListOf<HTMLButtonElement>;
      if (allTabs.length === 0) return;

      let currentIndex = -1;
      allTabs.forEach((tab, index) => {
        if (tab.getAttribute('aria-selected') === 'true') {
          currentIndex = index;
        }
      });

      if (currentIndex === -1) return;

      let nextIndex = currentIndex;

      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          event.preventDefault();
          nextIndex = (currentIndex + 1) % allTabs.length;
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          event.preventDefault();
          nextIndex = (currentIndex - 1 + allTabs.length) % allTabs.length;
          break;
        case 'Home':
          event.preventDefault();
          nextIndex = 0;
          break;
        case 'End':
          event.preventDefault();
          nextIndex = allTabs.length - 1;
          break;
        default:
          return;
      }

      const nextTabElement = allTabs[nextIndex];
      const nextTabId =
        nextTabElement.getAttribute('aria-controls')?.replace('panel-', '') ||
        nextTabElement.id.replace('tab-', '');

      if (nextTabId) {
        setActiveTab(nextTabId);
        delayedFocus(() => {
          nextTabElement.focus();
        });
      }
    };

    return (
      <div
        ref={ref}
        className={`${styles.tabList} ${className}`}
        role="tablist"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {children}
      </div>
    );
  }
);

TabList.displayName = 'TabList';
