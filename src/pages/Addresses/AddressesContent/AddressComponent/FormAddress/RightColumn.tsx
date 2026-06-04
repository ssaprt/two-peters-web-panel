import { observer } from "mobx-react-lite";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { ListLinkFairs } from "./ListLinkFairs";
import styles from "./FormAddress.module.css";
import { LastColumn } from "./LastColumn";
import { Dating } from "./Dating";
import { addressesContentState } from "@/stores/ComponentsState/AddressesContentState";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { fairsStore } from "@/stores/FairsStore";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";

export const RightColumn = observer(() => {
  return (
    <div className={styles.rColumn}>
      <div className={styles.rTop}>
        <Dating />
        <LastColumn />
      </div>

      {fairsStore.dataCount > 0 ? <ListLinkFairs /> : <DefaultLoader elementIsReady={false} />}

      <div className={styles.buttons}>
        <SaveButton type="submit">Сохранить</SaveButton>
        <CancelButton
          type="button"
          onClick={() => {
            addressesContentState.helper(null);
            addressesContentState.setCurrentAddress();
          }}
        >
          Закрыть
        </CancelButton>
      </div>
    </div>
  );
});
