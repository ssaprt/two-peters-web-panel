import { observer } from "mobx-react-lite";
import styles from "./Popup.module.css";
import { useEffect, useRef } from "react";
import { useFirstMounted } from "@/hooks/Utils/useFirstMounted";
import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { InputAndLabelTextBox } from "@/components/input/InputAndLabelTextBox/InputAndLabelTextBox";
import TrashIcon from "@/assets/icons/common/trash.svg?react";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";

interface AdditionalParametrsProps {
  mounted: boolean;
  parametr: {
    id: string;
    text: string;
    price: string;
  };
}

export const AdditionalParametrs = observer(({ mounted, parametr }: AdditionalParametrsProps) => {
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
      tourContentState.deleteItem(parametr.id);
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
      <div className={styles.parametrTitle}>
        <span>Текст</span>
        <InputAndLabelTextBox
          props={{
            placeholder: "",
            value: parametr.text,
            required: true,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
              tourContentState.setItem(parametr.id, "text", e.target.value),
          }}
          idAndForHTML="features"
          labelText="Пример: Прогулка по вершине горы"
        />
      </div>

      <div className={styles.parametrTitle}>
        <span>Цена</span>
        <InputAndLabelTextBox
          props={{
            placeholder: "",
            value: parametr.price,
            required: true,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
              tourContentState.setItem(parametr.id, "price", e.target.value),
          }}
          idAndForHTML="features"
          labelText="Пример: Цена за включение в сэт 2000р\час"
        />
      </div>
    </div>
  );
});
