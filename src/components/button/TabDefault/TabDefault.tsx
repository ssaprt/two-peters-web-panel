import styles from "./TabDefault.module.css";

interface TabDefaultProps {
  icon?: React.ReactNode | null;
  title: string;
  activeTab?: boolean;
  [key: string]: any;
}

export const TabDefault = ({
  icon,
  title,
  activeTab,
  ...props
}: TabDefaultProps) => {
  return (
    <button
      {...props}
      className={`${styles.tabDefault} ${activeTab && styles.active}`}
    >
      <div className={styles.inner}>
        {icon}
        <span>{title}</span>
      </div>
    </button>
  );
};
