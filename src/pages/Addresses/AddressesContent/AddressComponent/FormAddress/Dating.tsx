import { observer } from "mobx-react-lite";
import styles from "./FormAddress.module.css";
import { DayRow } from "./DayRow";

export const Dating = observer(() => {
  return (
    <div className={styles.sectionRight}>
      <span className={styles.generalTitle}>График работы</span>
      {Array.from({ length: 7 }).map((_, index) => (
        <DayRow key={index} index={index} />
      ))}
    </div>
  );
});
