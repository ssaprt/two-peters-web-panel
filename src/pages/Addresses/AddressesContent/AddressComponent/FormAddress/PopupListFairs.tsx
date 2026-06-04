import { observer } from "mobx-react-lite";
import styles from "./FormAddress.module.css";
import { useOperationModalForAddressesContent } from "@/hooks/useOperationModal/useOperationModalForAddressesContent";
import { addressesContentState } from "@/stores/ComponentsState/AddressesContentState";
import { OverlayForNodeContent } from "@/components/modals/OverlayForNodeContent/OverlayForNodeContent";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";

import { DefaultScrollBarScroll } from "@/components/scrollbar/DefaultScrollBarScroll/DefaultScrollBarScroll";
import { FairFromList } from "./FairFromList";

export const PopupListFairs = observer(() => {
  const { modalData, utilsData } = useOperationModalForAddressesContent(addressesContentState.modalList);

  return (
    modalData.openModal &&
    addressesContentState.FILTERED.length > 0 && (
      <OverlayForNodeContent
        style={{ width: "600px", height: "600px", padding: "0px 10px", paddingLeft: "10px", gap: "6px" }}
        modalData={modalData}
        utilsData={utilsData}
      >
        <span className={styles.generalTitle} style={{ marginBottom: "0px" }}>
          Выберите необходимое событие
        </span>
        <div className={styles.overlayScroller}>
          <div className={styles.list}>
            {addressesContentState.FILTERED.length > 0 &&
              addressesContentState.FILTERED.map((f) => <FairFromList key={f} f={f} />)}
          </div>
          <DefaultScrollBarScroll />
        </div>
        <div className={styles.divClose}>
          <CancelButton type="button" onClick={() => addressesContentState.modalList.isHide()}>
            Закрыть
          </CancelButton>
        </div>
      </OverlayForNodeContent>
    )
  );
});
