import styles from "./PagesBox.module.css";
//eslint-disable-next-line
export const PagesBox = ({ children }: any) => {
  return <div className={styles.blockContent}>{children}</div>;
};
