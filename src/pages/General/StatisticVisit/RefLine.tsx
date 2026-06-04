import { ReferenceLine } from "recharts";
import { useChartVisit } from "@/hooks/General/ChartVisit/useChartVisit";

export const RefLine = () => {
  const { todayX } = useChartVisit();
  if (!todayX) return null;
  return (
    <ReferenceLine
      x={todayX}
      stroke="var(--success-color)"
      fill="var(--success-color)"
      strokeWidth={1}
      strokeLinecap="round"
      strokeDasharray="0 0"
      label={{
        value: "Сегодня",
        position: "insideTopRight",
        style: {
          fill: "var(--success-color)",
        },
      }}
    />
  );
};
