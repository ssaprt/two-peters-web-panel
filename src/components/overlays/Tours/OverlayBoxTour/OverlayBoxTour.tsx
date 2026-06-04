import styles from "./OverlayBoxTour.module.css";

interface OverlayBoxProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const OverlayBoxTour = ({ children, style, ...props }: OverlayBoxProps) => {
  return (
    <div style={style} {...props} className={styles.overlay}>
      {children}
    </div>
  );
};
