import { useChartVisit } from "@/hooks/General/ChartVisit/useChartVisit";
import { Tooltip as T } from "recharts";

export const Tooltip = () => {
  const { todayX, labelMap } = useChartVisit();
  return (
    <T
      cursor={{
        stroke: "var(--global-color-link)",
        strokeWidth: 1,
        strokeOpacity: 0.3,
      }}
      content={({ active, payload, label }) => {
        if (active && payload && payload.length) {
          const isToday = Number(label) === todayX;
          return (
            <div
              style={{
                background: isToday ? "var(--success-color)" : "var(--global-color-link)",
                padding: 4,
                border: "1px solid var(--global-bg-color)",
                borderRadius: 4,
                color: "var(--global-bg-color)",
              }}
            >
              <p>Отрезок даты: {labelMap[label!] ?? label}</p>
              <p>Посещения: {payload[0].value}</p>
              {isToday && <p>Сегодня</p>}
            </div>
          );
        }
        return null;
      }}
    />
  );
};
