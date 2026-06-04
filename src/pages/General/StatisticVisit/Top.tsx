import { observer } from "mobx-react-lite";
import styles from "./StatisticVisit.module.css";
import { Select } from "@/components/select/Select/Select";
import StatisticsIcon from "@/assets/icons/general/statistics.svg?react";
import { visitStore } from "@/stores/VisitStore";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";

export const Top = observer(({ setHideLoader }: { setHideLoader: (val: boolean) => void }) => {
  const selectList = { week: "Неделя", month: "Месяц", year: "Год", all: "Все время" };
  return (
    <>
      <div className={styles.top}>
        <div className={styles.title}>
          <StatisticsIcon />
          <span>Статистика уникальных посещений</span>

          <span className={styles.period}>Период: {visitStore.visits.meta.label}</span>
        </div>

        <div className={styles.diapozonView}>
          <span>Диапозон отображения:</span>
          <Select
            style={{ pointerEvents: visitStore.loading ? "none" : "auto" }}
            listSelect={selectList}
            defaultValue={"month"}
            valueBack={(value) => {
              visitStore.setData(value as "week" | "month" | "year" | "all", 0);
              setHideLoader(false);
            }}
          />
        </div>
      </div>
      <DefaultReference style={{ width: "100%" }}>
        <span style={{ color: "var(--global-color-link)" }}>
          Статистика посещений сайта two-peters.ru. На графике отображается количество новых пользователей,
          которые ранее не посещали сайт. Данный график хорошо отражает прогресс прироста новых посетителей.
        </span>
      </DefaultReference>
    </>
  );
});
