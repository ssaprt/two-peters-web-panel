import { useChartVisit } from "@/hooks/General/ChartVisit/useChartVisit";
import { XAxis } from "recharts";

export const X = () => {
  const { labelMap } = useChartVisit();
  return (
    <XAxis
      axisLine={false}
      tickLine={false}
      dataKey="x"
      type="category"
      tickFormatter={(v) => labelMap[String(v)] ?? v}
    />
  );
};
