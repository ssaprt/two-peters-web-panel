import { observer } from "mobx-react-lite";
import styles from "./Content.module.css";
import { DefaultSwitch } from "@/components/switch/DefaultSwitch/DefaultSwitch";
import { useEffect, useState } from "react";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import EditIcon from "@/assets/icons/common/edit.svg?react";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { Tour } from "@/stores/ToursStore";
import { addNotification } from "@/utils/addNotification";

export const TopRight = observer(({ tour }: { tour: Tour }) => {
  const [isSwitch, setIsSwitch] = useState(false);

  useEffect(() => {
    setIsSwitch(false);
    if (isSwitch) {
      const mess = (
        <div className={styles.message}>
          <span>Тур</span>
          <b>{` ${tour.title}`}</b>
          <span> успешно </span>
          <b>
            {tour.active ? "открыт " : "закрыт "}
            <span>для просмотра</span>
          </b>
        </div>
      );
      addNotification({
        message: mess,
        type: "success",
      });
    }
  }, [tour.active]);

  return (
    <div className={styles.topRight}>
      <div data-tooltip="Видно ли пользователям сайта данный тур">
        <DefaultSwitch
          disabled={!tourContentState.PERMISSIONS.edit}
          loading={isSwitch}
          switchTriggerValue={tour.active === 1}
          returnValueFn={() => {
            tour.switchVisibility();
            setIsSwitch(true);
          }}
        />
      </div>

      <TematicalColorButton
        onClick={() => tourContentState.action("edit", tour)}
        icon={<EditIcon />}
        disabled={!tourContentState.PERMISSIONS.edit}
      >
        Редактировать
      </TematicalColorButton>
      <CancelButton
        onClick={() => tourContentState.action("delete", tour)}
        disabled={!tourContentState.PERMISSIONS.delete}
      >
        Удалить
      </CancelButton>
    </div>
  );
});
