import { getTodayX, helperNaming } from "@/pages/General/StatisticVisit/helper";
import { visitStore } from "@/stores/VisitStore";

export const useChartVisit = () => {
  const { end, title } = helperNaming(visitStore.visits.period);
  const todayX = getTodayX(visitStore.visits.period, visitStore.visits.offset);
  const labelMap = Object.fromEntries(visitStore.chartData.map((i) => [i.x, i.label]));

  return {
    helper: {
      end,
      title,
    },
    todayX,
    labelMap,
  };
};
