import { observer } from "mobx-react-lite";
import styles from "./NotePatches.module.css";
import { OverlayForNodeContent } from "@/components/modals/OverlayForNodeContent/OverlayForNodeContent";
import { useOperationModal } from "@/hooks/useOperationModal/useOperationModal";
import { formNotesStore, utilsNotes } from "@/stores/NotesStore";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { Item } from "./Item";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { DefaultScrollBarScroll } from "@/components/scrollbar/DefaultScrollBarScroll/DefaultScrollBarScroll";
import { SaveOutlined } from "@ant-design/icons";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";

export const Popup = observer(() => {
  const { modalData, utilsData } = useOperationModal(utilsNotes, formNotesStore.modal);
  return modalData.openModal ? (
    <OverlayForNodeContent
      style={{ width: "700px", height: "calc(100% - 100px)" }}
      modalData={modalData}
      utilsData={utilsData}
    >
      <div className={styles.overlayPopup}>
        <div className={styles.bodyPopup}>
          <div className={styles.scroll}>
            {formNotesStore.notes.length ? (
              [
                formNotesStore.notes.map(
                  (item, i) => <Item editMode={true} key={`popupEl${item.id}${i}`} item={item} />,
                  <TematicalColorButton onClick={() => {}}>Добавить обновление</TematicalColorButton>,
                ),
              ]
            ) : (
              <section className={styles.nf}>
                <NotFound title="Добавьте обновление" />
              </section>
            )}
            <TematicalColorButton icon={<PlusIcon />} onClick={() => formNotesStore.addNote()}>
              Добавить обновление
            </TematicalColorButton>
          </div>
          <DefaultScrollBarScroll />
        </div>
        <div className={styles.buttonsActionBlock}>
          <SaveButton icon={<SaveOutlined />} onClick={() => formNotesStore.save()}>
            Сохранить
          </SaveButton>
          <CancelButton
            onClick={() => {
              formNotesStore.modal.isHide();
              formNotesStore.clear();
            }}
          >
            Закрыть
          </CancelButton>
        </div>
      </div>
    </OverlayForNodeContent>
  ) : null;
});
