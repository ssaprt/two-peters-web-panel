import styles from "./PagesBox.module.css";
import { useRef } from "react";
import { DefaultScrollBarScroll } from "@/components/scrollbar/DefaultScrollBarScroll/DefaultScrollBarScroll";
export const PagesBody = ({ children }: React.PropsWithChildren) => {
  const bodyRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={bodyRef} className={styles.body}>
      <div className={styles.inner}>{children}</div>
      <DefaultScrollBarScroll />
    </div>
  );
};
