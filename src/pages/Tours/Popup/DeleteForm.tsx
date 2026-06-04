import { observer } from "mobx-react-lite";
import styles from "./Popup.module.css";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { toursUtils } from "@/stores/ToursStore";

export const DeleteForm = observer(() => {
  return (
    <div className={styles.delete}>
      <DefaultReference style={{ width: "fit-content" }}>
        <span>
          Вы действительно хотите удалить тур "<b>{tourContentState.tour.title}</b>"?
        </span>
      </DefaultReference>
      <div className={`${styles.buttons} ${styles.buttonsDel}`}>
        <SaveButton onClick={() => toursUtils.setTour({ id: tourContentState.tour.id }, "delete-tour")}>
          Подтвердить
        </SaveButton>
        <CancelButton onClick={() => tourContentState.action(null)}>Отмена</CancelButton>
      </div>
    </div>
  );
});
