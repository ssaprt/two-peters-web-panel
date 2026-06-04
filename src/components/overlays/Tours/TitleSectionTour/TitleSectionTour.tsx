import React from "react";
import styles from "./TitleSectionTour.module.css";

interface TitleSectionTourProps {
  children: React.ReactNode;
}

export const TitleSectionTour = ({ children, ...props }: TitleSectionTourProps) => {
  return (
    <div {...props} className={styles.title}>
      {children}
    </div>
  );
};
