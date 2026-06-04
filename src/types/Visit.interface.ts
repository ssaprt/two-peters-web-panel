type Meta = {
  from: string;
  to: string;
  label: string;
  hasPrev: boolean;
  hasNext: boolean;
};

type WeekData = {
  period: "week";
  periodData: { day: number; count: number }[];
  offset: number;
  meta: Meta;
};

type MonthData = {
  period: "month";
  periodData: { day: number; count: number }[];
  offset: number;
  meta: Meta;
};

type YearData = {
  period: "year";
  periodData: { month: number; count: number }[];
  offset: number;
  meta: Meta;
};

type YearSData = {
  period: "all";
  periodData: { year: number; count: number }[];
  offset: number;
  meta: Meta;
};

export type VisitInterface = WeekData | MonthData | YearData | YearSData;
