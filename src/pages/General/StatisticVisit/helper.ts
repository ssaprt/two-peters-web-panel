const helperNaming = (period: "week" | "month" | "year" | "all") => {
  if (period === "all") {
    return {
      end: "",
      title: "",
    };
  }
  const end = period === "week" ? "ая" : "ий";
  const title = period === "week" ? "неделя" : period === "month" ? "месяц" : "год";
  return {
    end,
    title,
  };
};

function getTodayX(period: "week" | "month" | "year" | "all", offset: number) {
  const now = new Date();

  if (offset !== 0) return null; // не текущий период

  switch (period) {
    case "week":
      return now.getDay() === 0 ? 7 : now.getDay();

    case "month":
      return now.getDate();

    case "year":
      return now.getMonth() + 1;

    case "all":
      return now.getFullYear();

    default:
      return null;
  }
}

export { helperNaming, getTodayX };
