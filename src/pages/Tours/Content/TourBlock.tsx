import { TourBlock as TB } from "@/types/ToursTypes";
import styles from "./Content.module.css";
import ItemIcon from "@/assets/icons/tours/item.svg?react";

// interface TourBlockProps {
//   props: TourismBlock
// }

export const TourBlock = ({ ...props }: TB) => {
  return (
    <div className={styles.tourItem}>
      <span className={styles.titleItem}>
        <ItemIcon />
        {props.data.title}
      </span>
      <p>{props.data.price}</p>
    </div>
  );
};
