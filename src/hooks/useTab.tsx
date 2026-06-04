// hooks/usePersistentTab.ts

import { useSearchParams } from "react-router-dom";

export function usePersistentTab(componentName: string, defaultTab: string, allowedTabs: string[]) {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlTab = searchParams.get("tab");
  const storedTab = localStorage.getItem(`${componentName}-tab`);

  const isValid = (tab: string | null): tab is string => !!tab && allowedTabs.includes(tab);

  const activeTab = isValid(urlTab) ? urlTab : isValid(storedTab) ? storedTab : defaultTab;

  const changeTab = (tab: string) => {
    setSearchParams({ tab }, { replace: true });
    localStorage.setItem(`${componentName}-tab`, tab);
  };

  return [activeTab, changeTab] as const;
}
