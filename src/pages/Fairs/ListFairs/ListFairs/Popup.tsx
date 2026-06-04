import { OverlayForNodeContent } from "@/components/modals/OverlayForNodeContent/OverlayForNodeContent";
import styles from "./ListFairs.module.css";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { fairsUtils } from "@/stores/FairsStore";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { FormFairComponent } from "../../FormFair/FormFair/FormFair";
import { observer } from "mobx-react-lite";
import { formFairStore } from "@/stores/FormFair";
import { useOperationModalForFairs } from "@/hooks/useOperationModal/useOperationModalForFairs";
import { fairsContentState } from "@/stores/ComponentsState/FairsContentState";

export const Popup = observer(() => {
  const { modalData, utilsData } = useOperationModalForFairs(fairsContentState.modal);

  return (
    modalData.openModal && (
      <OverlayForNodeContent
        modalData={modalData}
        utilsData={utilsData}
        style={{
          width:
            fairsContentState.ACTION === "add" || fairsContentState.ACTION === "edit"
              ? formFairStore.action_fair
                ? "94vw"
                : "300px"
              : "auto",
          height:
            fairsContentState.ACTION === "add" || fairsContentState.ACTION === "edit"
              ? formFairStore.action_fair
                ? "94vh"
                : "300px"
              : "auto",
          maxWidth: "1200px",
        }}
      >
        {fairsContentState.ACTION === "delete" && (
          <>
            <DefaultReference title="Подтверждение удаления">
              Вы уверены, что хотите удалить данное событие?
            </DefaultReference>
            <div className={styles.deleteBlock}>
              <SaveButton
                onClick={() => {
                  fairsUtils.setFairs({ id: formFairStore.id }, "delete-fair");
                  fairsContentState.setAction(undefined);
                }}
              >
                Подтвердить
              </SaveButton>
              <CancelButton
                onClick={() => {
                  modalData.isHide();
                  fairsContentState.setAction(undefined);
                }}
              >
                Отменить
              </CancelButton>
            </div>
          </>
        )}
        {(fairsContentState.ACTION === "add" || fairsContentState.ACTION === "edit") && (
          <FormFairComponent
            backAction={() => {
              fairsContentState.modal.isHide();
              fairsContentState.setAction(undefined);
            }}
          />
        )}
      </OverlayForNodeContent>
    )
  );
});
