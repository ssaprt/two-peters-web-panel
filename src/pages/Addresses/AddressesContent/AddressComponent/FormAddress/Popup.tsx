import { observer } from "mobx-react-lite";
import { OverlayForNodeContent } from "@/components/modals/OverlayForNodeContent/OverlayForNodeContent";
import { addressesStore } from "@/stores/AddressesStore";
import { useOperationModalForAddressesContent } from "@/hooks/useOperationModal/useOperationModalForAddressesContent";
import { addressesContentState } from "@/stores/ComponentsState/AddressesContentState";
import { RightColumn } from "./RightColumn";
import { addressUtils } from "@/stores/AddressesStore";
import { LeftColumn } from "./LeftColumn";
import { CenterColumn } from "./CenterColumn";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { useFormAddress } from "@/hooks/Addresses/useFormAddress";
import styles from "./FormAddress.module.css";
import { FormProvider } from "react-hook-form";
import React from "react";
import { useOnErrorWithNotifications } from "@/hooks/Utils/useOnErrorWithNotifications";
import { fairsStore } from "@/stores/FairsStore";
import { Left } from "@/pages/Fairs/ListFairs/FairContainer/Left";
import { Center } from "@/pages/Fairs/ListFairs/FairContainer/Center";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";

export const Popup = observer(() => {
  const { dataForm, file, preview, clear, change, onSubmit } = useFormAddress();
  const { modalData, utilsData } = useOperationModalForAddressesContent(addressesContentState.modal);
  let sizesPopup: { width: string; height: string } | null = null;
  const onError = useOnErrorWithNotifications();

  switch (addressesStore.CURRENT_ACTION) {
    case "add":
      sizesPopup = {
        width: "88vw",
        height: "94vh",
      };
      break;

    case "edit":
      sizesPopup = {
        width: "88vw",
        height: "94vh",
      };
      break;

    case "delete":
      sizesPopup = {
        width: "400px",
        height: "auto",
      };
      break;

    case "show_fairs":
      sizesPopup = {
        width: "620px",
        height: "94vh",
      };
      break;
  }

  return (
    modalData.openModal && (
      <OverlayForNodeContent
        style={
          addressesContentState.MINIMALIZE
            ? { width: "300px", height: "300px" }
            : (sizesPopup as React.CSSProperties)
        }
        modalData={modalData}
        utilsData={utilsData}
      >
        <FormProvider {...dataForm}>
          {["add", "edit"].includes(addressesStore.CURRENT_ACTION as string) && (
            <form
              key={dataForm.getValues().id ?? "new"}
              className={styles.root}
              onSubmit={dataForm.handleSubmit(onSubmit, onError)}
            >
              <LeftColumn />
              <CenterColumn file={file} changeFile={change} clear={clear} preview={preview} />
              <RightColumn />
            </form>
          )}

          {addressesStore.CURRENT_ACTION === "delete" && (
            <>
              <DefaultReference style={{ width: "100%" }} title="Вы действительно хотите удалить адрес?">
                <span>
                  Адрес <b>{dataForm.getValues().address}</b> будет удален
                </span>
              </DefaultReference>
              <div className={styles.deleteBlock}>
                <SaveButton type="button" onClick={() => addressUtils.deleteAddress(dataForm.getValues().id)}>
                  Подтвердить
                </SaveButton>
                <CancelButton type="button" onClick={() => addressesContentState.helper(null)}>
                  Отменить
                </CancelButton>
              </div>
            </>
          )}

          {addressesStore.CURRENT_ACTION === "show_fairs" && (
            <div className={styles.messagesBox}>
              <div className={styles.header}>
                <span>Связанные события</span>
                <TematicalColorButton onClick={() => addressesContentState.helper(null)}>
                  Закрыть
                </TematicalColorButton>
              </div>
              <div className={styles.wrapper}>
                <div className={styles.scroll}>
                  {addressesStore.getAddressFromId(addressesContentState.CURRENT_ADDRESS!.id)!.fairs_ids.map((f_with_a) => {
                    const f = fairsStore.getFairFromId(f_with_a);
                    return (
                      f && (
                        <div  key={`f${f.id}`} className={styles.fItem}>
                          <Left fair={f} />
                          <Center fair={f} />
                        </div>
                      )
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </FormProvider>
      </OverlayForNodeContent>
    )
  );
});
