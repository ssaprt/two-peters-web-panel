import AddressIcon from "@/assets/icons/sort/address.svg?react";
import PhoneIcon from "@/assets/icons/tours/phone.svg?react";
import { Reviews } from "@/components/reviews/Reviews/Reviews";
import { Tour } from "@/stores/ToursStore";
import { TourDTO } from "@/types/ToursTypes";
import { observer } from "mobx-react-lite";
import styles from "./Content.module.css";
import { Images } from "./Images/Images";
import { TopRight } from "./TopRight";

interface TourItemProps {
  tour: TourDTO;
}

export const TourItem = observer(({ tour }: TourItemProps) => {
  return (
    <div className={styles.tour}>
      <Images images={tour.images} id={tour.id} />

      <div className={styles.content}>
        <div className={styles.top}>
          <span className={styles.title} data-tooltip={tour.title}>
            {tour.title}
          </span>
          <TopRight tour={tour as Tour} />
          <div className="absolute top-[60px] left-[10px] py-[2px] px-3 rounded-full bg-[var(--global-bg-color)]">
            <Reviews entity_id={Number(tour.id)} entity_type="tour" name={tour.title} />
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.bottomItem}>
            <PhoneIcon />
            <span>{tour.blocks.filter((block) => block.type === "booking")[0].data.text}</span>
          </div>

          <div className={styles.bottomItem} data-tooltip={`Место проведения: ${tour.address}`}>
            <span>{`Место проведения: ${tour.address}`}</span>
            <AddressIcon />
          </div>
        </div>
      </div>
    </div>
  );
});
