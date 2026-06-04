import { Fair } from "@/stores/FairsStore";
import { observer } from "mobx-react-lite";
import styles from "./FairContainer.module.css";

interface LeftProps {
  fair: Fair;
}

export const Left = observer(({ fair }: LeftProps) => {
  return (
    <div className={styles.left}>
      <span data-tooltip={fair.title_article}>{fair.title_article}</span>
    </div>
  );
});
