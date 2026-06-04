import { useChartVisit } from "@/hooks/General/ChartVisit/useChartVisit";
import styles from "./StatisticVisit.module.css";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { observer } from "mobx-react-lite";
import { visitStore } from "@/stores/VisitStore";

export const Navigation = observer(({ isClickForBack }: { isClickForBack: () => void }) => {
  const { end, title } = useChartVisit().helper;
  return (
    <div
      className={styles.viewButton}
      style={{
        display: visitStore.visits.period === "all" ? "none" : "flex",
      }}
    >
      <span>Навигация</span>
      <TematicalColorButton
        disabled={!visitStore.visits.meta.hasPrev || visitStore.loading}
        onClick={() => {
          visitStore.setData(visitStore.visits.period, visitStore.visits.offset - 1);
          isClickForBack();
        }}
      >
        {`предыдущ${end} ${title}`}
      </TematicalColorButton>
      <TematicalColorButton
        disabled={visitStore.visits.offset === 0 || visitStore.loading}
        onClick={() => {
          visitStore.setData(visitStore.visits.period, 0);
          isClickForBack();
        }}
      >
        {`текущ${end} ${title}`}
      </TematicalColorButton>
      <TematicalColorButton
        disabled={!visitStore.visits.meta.hasNext || visitStore.loading}
        onClick={() => {
          visitStore.setData(visitStore.visits.period, visitStore.visits.offset + 1);
          isClickForBack();
        }}
      >
        {`следующ${end} ${title}`}
      </TematicalColorButton>
    </div>
  );
});
