import { TextAreaWithScrollBar } from "@/components/textarea/TextAreaWithScrollBar/TextAreaWithScrollBar";
import { addressesContentState } from "@/stores/ComponentsState/AddressesContentState";
import { observer } from "mobx-react-lite";
import { useFormContext } from "react-hook-form";
import styles from "./FormAddress.module.css";

export const LastColumn = observer(() => {
  const { setValue } = useFormContext();
  return (
    <div className={styles.sectionRR}>
      <span className={styles.generalTitle}>Описание</span>
      <TextAreaWithScrollBar backValue={(e) => setValue("description", e)}>
        {addressesContentState.CURRENT_ADDRESS?.description}
      </TextAreaWithScrollBar>
    </div>
  );
});
