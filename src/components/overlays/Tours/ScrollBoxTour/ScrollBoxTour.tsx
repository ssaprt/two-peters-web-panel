import React from "react";
import styles from "./ScrollBoxTour.module.css";

interface ScrollBoxTourProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const ScrollBoxTour = ({ children, style, ...props }: ScrollBoxTourProps) => {
  return (
    <div style={style} {...props} className={styles.scrollBox}>
      {children}
    </div>
  );
};
