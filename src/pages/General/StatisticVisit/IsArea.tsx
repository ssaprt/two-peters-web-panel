import { Area } from "recharts";

export const IsArea = () => {
  return (
    <Area
      type="monotone"
      dataKey="value"
      stroke="var(--global-color-link)"
      fill="var(--default-backdrop-color)"
      activeDot={{
        r: 6,
        fill: "var(--default-backdrop-color)",
        stroke: "var(--global-color-link)",
        strokeWidth: 1,
      }}
    />
  );
};
