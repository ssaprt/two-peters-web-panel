import CurrentIcon from "@/assets/icons/fairs/current.svg?react";
import EndIcon from "@/assets/icons/fairs/end.svg?react";
import { Fair } from "@/stores/FairsStore";
import { observer } from "mobx-react-lite";
import React from "react";
import styles from "./FairContainer.module.css";
import { parseFairDates } from "./parseFairDates";

interface CenterProps {
  fair: Fair;
}

export const Center = observer(({ fair }: CenterProps) => {
  let clName: string;
  let text: string;
  let icon: React.ReactNode;
  let color = "";

  switch (parseFairDates(fair.date_start, fair.date_end).status) {
    case "end":
      clName = styles.end;
      text = "Завершено";
      icon = <EndIcon />;
      color = "var(--global-neutral-color)";
      break;
    case "current":
      clName = styles.current;
      text = "В разгаре";
      icon = <CurrentIcon />;
      color = "var(--success-color)";
      break;
    case "new":
      clName = styles.new;
      text = "Еще не началось";
      icon = <EndIcon />;
      color = "var(--global-color-link)";
      break;
  }

  return (
    <div className={styles.center}>
      <div className={`${styles.dates} ${clName}`}>
        <span data-tooltip={text} data-bgcolor={color}>
          {parseFairDates(fair.date_start, fair.date_end).dateStart} -{" "}
          {parseFairDates(fair.date_start, fair.date_end).dateEnd}
        </span>
        {icon}
      </div>
    </div>
  );
});
