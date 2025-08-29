import { createContext, useContext } from 'react';

export interface TabContextType {
  activeTab: string;
  setActiveTab: (tabId: string) => void;
}

const TabContext = createContext<TabContextType | undefined>(undefined);

const useTabContext = () => {
  const context = useContext(TabContext);
  if (!context) {
    throw new Error('Tab components must be used within a TabView');
  }
  return context;
};

export { useTabContext, TabContext };
