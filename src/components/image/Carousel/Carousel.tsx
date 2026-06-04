import styles from "./Carousel.module.css";
import { Carousel as AntdCarousel } from "antd";

interface CarouselProps {
  children: React.ReactNode;
}

export const Carousel = ({ children }: CarouselProps) => {
  return (
    <AntdCarousel arrows draggable infinite={true} className={styles.carousel}>
      {children}
    </AntdCarousel>
  );
};
