import { observer } from "mobx-react-lite";
import styles from "./FormAddress.module.css";
import { addressesContentState } from "@/stores/ComponentsState/AddressesContentState";
import { IsFair } from "./IsFair";
import IconPlus from "@/assets/icons/common/plus.svg?react";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import { PopupListFairs } from "./PopupListFairs";
import { DefaultScrollBarScroll } from "@/components/scrollbar/DefaultScrollBarScroll/DefaultScrollBarScroll";

export const ListLinkFairs = observer(() => {
  return (
    <>
      <span className={styles.generalTitle} style={{ marginBottom: "6px" }}>
        Связанные события{" "}
        {addressesContentState.FILTERED.length > 0 && (
          <SaveButton
            type="button"
            icon={<IconPlus />}
            onClick={() => addressesContentState.modalList.isOpen()}
          >
            Добавить событие
          </SaveButton>
        )}
      </span>
      <div className={styles.listFairs}>
        <div className={styles.scroller}>
          {addressesContentState.CURRENT_ADDRESS?.fairs_ids &&
          addressesContentState.CURRENT_ADDRESS?.fairs_ids?.length > 0 ? (
            addressesContentState.CURRENT_ADDRESS?.fairs_ids.map((fairId) => (
              <IsFair key={fairId} fairId={fairId} />
            ))
          ) : (
            <NotFound title="Не добавлено ни одного события" />
          )}
        </div>
        <DefaultScrollBarScroll />
      </div>
      <PopupListFairs />
    </>
  );
});
