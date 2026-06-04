import { observer } from "mobx-react-lite";
import styles from "./Popup.module.css";
import { TourBlock } from "@/types/ToursTypes";
import { InputAndLabelTextBox } from "@/components/input/InputAndLabelTextBox/InputAndLabelTextBox";
import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import React, { useEffect, useRef } from "react";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import PlusIcon from "@/assets/icons/common/plus.svg?react";
import TrashIcon from "@/assets/icons/common/trash.svg?react";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { useFirstMounted } from "@/hooks/Utils/useFirstMounted";
import { Parametr } from "./Parametr";

interface TourItemProps {
  tour: TourBlock;
  mounted: boolean;
}

export const TourItem = observer(({ tour, mounted }: TourItemProps) => {
  const refItem = useRef<HTMLDivElement>(null);
  const isMounted = useFirstMounted();
  const isMountedAndMounted = !isMounted && mounted;

  const handleDelete = (e: React.MouseEvent) => {
    const el = e.currentTarget.parentNode as HTMLDivElement;
    if (el) {
      el.style.height = el.scrollHeight + "px";
      requestAnimationFrame(() => {
        el.classList.add(styles.del);
      });
    }
  };

  const endAnim = (e: React.AnimationEvent) => {
    if (e.animationName.includes("forDelete")) {
      tourContentState.deleteBlock(tour.id);
    }
    if (e.animationName.includes("shows")) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          (refItem.current as HTMLElement).scrollIntoView({ behavior: "smooth", block: "end" });
          (refItem.current as HTMLElement).style.maxHeight = "auto";
        });
      });
    }
  };

  useEffect(() => {
    if (isMountedAndMounted) {
      (refItem.current as HTMLElement).classList.add(styles.isShow);
    }
  }, [isMountedAndMounted]);

  return (
    <div ref={refItem} onAnimationEnd={endAnim} className={styles.item}>
      <CancelButton onClick={(e: React.MouseEvent) => handleDelete(e)} icon={<TrashIcon />}>
        <span>Удалить сэт</span>
      </CancelButton>
      <div className={styles.title}>
        <span>Название сэта</span>
        <InputAndLabelTextBox
          props={{
            placeholder: "",
            value: tour.data.title,
            required: true,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
              tourContentState.setBlockField(tour.id, "title", e.target.value),
          }}
          idAndForHTML="title"
          labelText="Пример: VIP"
        />

        <span>Цена сэта</span>
        <InputAndLabelTextBox
          props={{
            placeholder: "",
            value: tour.data.price,
            required: true,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
              tourContentState.setBlockField(tour.id, "price", e.target.value),
          }}
          idAndForHTML="price"
          labelText="Пример: 1.5 часа, 2000₽/гость"
        />

        {tour.data.features.map((feature) => (
          <Parametr feature={feature} tour={tour} key={feature.id} mounted={mounted} />
        ))}
        <div className={styles.last}>
          <SaveButton icon={<PlusIcon />} onClick={() => tourContentState.addFeature(tour.id)}>
            Добавить параметр
          </SaveButton>
        </div>
      </div>
    </div>
  );
});
