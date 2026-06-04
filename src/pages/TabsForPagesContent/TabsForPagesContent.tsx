import { usePersistentTab } from "@/hooks/useTab";
import styles from "./TabsForPagesContent.module.css";
import { TabDefault } from "@/components/button/TabDefault/TabDefault";
import { useState, useCallback, useEffect } from "react";

type TabRecord = {
  [key: string]: string;
};

interface TabsForPagesContentProps {
  tabs: TabRecord;
  path: string;
  children: Record<string, React.ReactNode>;
  icons?: Record<string, React.ReactNode>;
  lazy?: boolean; // Добавляем поддержку ленивой загрузки
}

export const TabsForPagesContent = ({
  tabs,
  path,
  children,
  icons,
  lazy = true,
}: TabsForPagesContentProps) => {
  const [activeTab, setActiveTab] = usePersistentTab(path, Object.keys(tabs)[0], Object.keys(tabs));

  const [loadedTabs, setLoadedTabs] = useState<Set<string>>(() => new Set([activeTab]));

  useEffect(() => {
    if (!loadedTabs.has(activeTab)) {
      //eslint-disable-next-line react-hooks/set-state-in-effect
      setLoadedTabs((prev) => new Set([...prev, activeTab]));
    }
  }, [activeTab, loadedTabs]);

  const handleTabChange = useCallback(
    (key: string) => {
      setActiveTab(key);
    },
    [setActiveTab],
  );

  return (
    <div className={styles.overlay}>
      <div className={styles.header}>
        {Object.entries(tabs).map(([key, value]) => (
          <TabDefault
            key={key}
            activeTab={activeTab === key}
            title={value}
            onClick={() => handleTabChange(key)}
            icon={icons && icons[key]}
          />
        ))}
      </div>

      <div className={styles.body}>
        {Object.entries(children).map(([key, content]) => {
          const shouldRender = !lazy || loadedTabs.has(key);

          return shouldRender ? (
            <div
              key={key}
              className={`${styles.tabContent} ${activeTab === key ? styles.active : ""}`}
              aria-hidden={activeTab !== key}
            >
              {content}
            </div>
          ) : null;
        })}
      </div>
    </div>
  );
};
