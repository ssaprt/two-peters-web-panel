import { observer } from "mobx-react-lite";
import styles from "./FormAddress.module.css";
import { TextAreaWithScrollBar } from "@/components/textarea/TextAreaWithScrollBar/TextAreaWithScrollBar";
import { addressesContentState } from "@/stores/ComponentsState/AddressesContentState";
import { useFormContext } from "react-hook-form";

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
