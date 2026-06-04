import { DefaultScrollBarScroll } from "@/components/scrollbar/DefaultScrollBarScroll/DefaultScrollBarScroll";
import styles from "./OverlayScrollTour.module.css";

interface OverlayScrollTourProps {
  children: React.ReactNode;
}

export const OverlayScrollTour = ({ children, ...props }: OverlayScrollTourProps) => {
  return (
    <div {...props} className={styles.overlayScroll}>
      {children}
      <DefaultScrollBarScroll />
    </div>
  );
};
