import Close from "@/assets/icons/common/close-sign.svg?react";
import Open from "@/assets/icons/common/open-sign.svg?react";
import { Day } from "@/stores/AddressesStore";
import { timeStore } from "@/stores/Time";
import { observer } from "mobx-react-lite";
import styles from "./AddressComponent.module.css";

interface BunnerProps {
  timezone: string;
  days: Day[];
}

export const Bunner = observer(({ timezone, days }: BunnerProps) => {
  const time = new Intl.DateTimeFormat("ru-RU", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
  }).format(timeStore.getTime);

  const openNow = timeStore.isOpenNow(days, timezone, timeStore.getTime);

  return (
    <div className={styles.bunner} data-tooltip={`Местное время: ${time}`}>
      {!openNow ? (
        <Close className={`${styles.svg} ${styles.close}`} />
      ) : (
        <Open className={`${styles.svg} ${styles.open}`} />
      )}
    </div>
  );
});
