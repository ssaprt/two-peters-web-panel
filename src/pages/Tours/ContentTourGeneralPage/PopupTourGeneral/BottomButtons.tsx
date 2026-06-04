import { observer } from "mobx-react-lite";
import styles from "../ContentTourGeneralPage.module.css";
import { tourGeneralPage, tourGeneralPageUtils } from "@/stores/TourGeneralPage";
import { SaveOutlined } from "@ant-design/icons";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";

export const BottomButtons = observer(() => {
  return (
    <div className={styles.topHeader}>
      <span>Редактирование тура на главной странице</span>
      <div className={styles.btns}>
        <SaveButton onClick={() => tourGeneralPageUtils.save()} icon={<SaveOutlined />}>
          Сохранить
        </SaveButton>
        <CancelButton onClick={() => tourGeneralPage.modal.isHide()}>Отменить изменения</CancelButton>
      </div>
    </div>
  );
});
