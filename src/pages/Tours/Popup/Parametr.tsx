import { observer } from "mobx-react-lite";
import styles from "./Popup.module.css";
import TrashIcon from "@/assets/icons/common/trash.svg?react";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { InputAndLabelTextBox } from "@/components/input/InputAndLabelTextBox/InputAndLabelTextBox";
import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { TourBlock } from "@/types/ToursTypes";
import { useFirstMounted } from "@/hooks/Utils/useFirstMounted";
import { useEffect, useRef } from "react";

interface ParametrProps {
  feature: {
    id: string;
    text: string;
  };
  tour: TourBlock;
  mounted: boolean;
}

export const Parametr = observer(({ feature, tour, mounted }: ParametrProps) => {
  const refParametr = useRef<HTMLDivElement>(null);
  const isMounted = useFirstMounted();
  const isMountedAndMounted = !isMounted && mounted;

  useEffect(() => {
    if (isMountedAndMounted) {
      (refParametr.current as HTMLElement).classList.add(styles.isShow);
    }
  });
  const handleDeleteParametr = (e: React.MouseEvent) => {
    const el = e.currentTarget.parentNode?.parentNode as HTMLDivElement;
    if (el) {
      el.style.height = el.scrollHeight + "px";
      requestAnimationFrame(() => {
        el.classList.add(styles.delPar);
      });
    }
  };

  const endAnim = (e: React.AnimationEvent) => {
    if (e.animationName.includes("fdp")) {
      console.log("delete");
      tourContentState.deleteFeature(tour.id, feature.id);
    }
  };

  return (
    <div className={styles.parametr} onAnimationEnd={endAnim} ref={refParametr}>
      <div className={styles.parametrTitle}>
        <span>Параметр</span>
        <CancelButton onClick={(e: React.MouseEvent) => handleDeleteParametr(e)} icon={<TrashIcon />}>
          Удалить параметр
        </CancelButton>
      </div>
      <InputAndLabelTextBox
        props={{
          placeholder: "",
          value: feature.text,
          required: true,
          onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
            tourContentState.setFeature(tour.id, feature.id, e.target.value),
        }}
        idAndForHTML="features"
        labelText="Пример: Посещение галереи"
      />
    </div>
  );
});
