import React, { forwardRef } from "react";
import styles from "./Set.module.css";

interface SetProps {
  children: React.ReactNode;
  ref?: React.Ref<HTMLDivElement>;
}

export const Set = forwardRef<HTMLDivElement, SetProps>(({ children, ref, ...props }: SetProps) => {
  return (
    <div {...props} className={styles.set} ref={ref}>
      {children}
    </div>
  );
});
