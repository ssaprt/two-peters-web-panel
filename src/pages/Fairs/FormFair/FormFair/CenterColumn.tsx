import { observer } from "mobx-react-lite";
import styles from "./FormFair.module.css";
import { EyeFilled, SaveFilled } from "@ant-design/icons";
import { ListNewTags } from "../ListNewTags/ListNewTags";
import { formFairStore } from "@/stores/FormFair";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { fairsUtils } from "@/stores/FairsStore";
import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { Tag } from "../Tag/Tag";
import { useState } from "react";
import { fairsContentState } from "@/stores/ComponentsState/FairsContentState";
import { DefaultScrollBarScroll } from "@/components/scrollbar/DefaultScrollBarScroll/DefaultScrollBarScroll";
import { addNotification } from "@/utils/addNotification";

interface CenterColumnProps {
  backAction: () => void;
}

export const CenterColumn = observer(({ backAction }: CenterColumnProps) => {
  const [openTrigger, setOpenTrigger] = useState(false);

  return (
    <div className={styles.center}>
      <span className={styles.title}>Описание события</span>
      <div className={styles.content}>
        <div className={styles.scroll}>
          {formFairStore.tags.map((tag, index) => (
            <Tag key={tag.id + "-" + tag.position} tag={tag} index={index} />
          ))}

          <ListNewTags
            openTrigger={openTrigger}
            selectedTag={(e) => {
              if (e.length) {
                formFairStore.addTag(e);
              }
              setOpenTrigger(!open);
            }}
          />
          <TematicalColorButton icon={<PlusIcon />} onClick={() => setOpenTrigger(true)}>
            Добавить элемент
          </TematicalColorButton>
        </div>
        <DefaultScrollBarScroll />
      </div>

      <div className={styles.buttons}>
        <TematicalColorButton
          icon={<EyeFilled />}
          onClick={() => {
            fairsContentState.setInfo();
            fairsContentState.modalPreview.isOpen();
          }}
        >
          Предварительный просмотр
        </TematicalColorButton>
        <SaveButton
          onClick={() => {
            const errors = fairsContentState.validate();
            if (errors.length) {
              const overlayError = (
                <ul>
                  {errors.map((e) => (
                    <li key={e.message}>{e.message}</li>
                  ))}
                </ul>
              );
              addNotification({ message: overlayError, type: "warning" });
              return;
            }
            formFairStore.setActionFair(false);
            fairsUtils.setFairs(formFairStore, formFairStore.new_fair ? "add-fair" : "edit-fair");
          }}
          icon={<SaveFilled />}
        >
          Сохранить
        </SaveButton>
        <CancelButton onClick={() => backAction()}>Отменить</CancelButton>
      </div>
    </div>
  );
});
