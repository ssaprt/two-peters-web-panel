import styles from "./FormAddress.module.css";
import { Accept } from "@/components/checkboxes/accept/Accept";
import { Date } from "@/components/input/Date/Date";
import { daysMap } from "@/utils/Addresses/addressComponentHelper";
import { useFormContext, useWatch } from "react-hook-form";

interface DayRowProps {
  index: number;
}

export const DayRow = ({ index }: DayRowProps) => {
  const { control, setValue } = useFormContext();
  const day = useWatch({ control, name: `days.${index}` });
  return (
    <div className={styles.sectionDate}>
      <span>{daysMap(day.day)}</span>
      <Date type="time" date={day.start} onChange={(e) => setValue(`days.${index}.start`, e)} />
      <span>-</span>
      <Date type="time" date={day.end} onChange={(e) => setValue(`days.${index}.end`, e)} />
      <input
        hidden
        onChange={(e) => setValue(`days.${index}.day_off`, e.target.checked ? 1 : 0)}
        type="checkbox"
        checked={day.day_off === 1}
        id={`day-${day.day}`}
      />
      <Accept
        style={{
          activeColor: "var(--global-color-link)",
          defaultBorder: "rgba(255, 255, 255, .13)",
          activeBorder: "var(--global-color-link)",
        }}
        returnValue={(e) => setValue(`days.${index}.day_off`, e ? 1 : 0)}
        id={day.day}
        checked={day.day_off === 1}
        title="Вых."
      />
    </div>
  );
};
