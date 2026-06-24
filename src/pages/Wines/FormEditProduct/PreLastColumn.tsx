import { Award } from "@/stores/AwardsStore";
import { observer } from "mobx-react-lite";
import { AwardsList } from "../Awards/AwardsList";
import styles from "./FormEditProduct.module.css";

interface PreLastColumnProps {
  productId: number;
  awards: Award[];
}

export const PreLastColumn = observer(({ productId, awards }: PreLastColumnProps) => {
  return (
    <div className={styles.preLastColumn}>
      <span className={styles.descriptionHeader}>Награды</span>
      <div className={styles.listAwards}>
        <AwardsList productId={productId} awards={awards || []} />
      </div>
    </div>
  );
});
