import { universalServices } from "@/services/UniversalServices";
import { VisitInterface } from "@/types/Visit.interface";
import { addNotification } from "@/utils/addNotification";
import { makeAutoObservable, runInAction, toJS } from "mobx";
import { LoadableMixIn } from "./LoadableMixIn";

const days = ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"];
const months = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

class VisitStore {
  visits: VisitInterface = {
    periodData: [],
    period: "week",
    offset: 0,
    meta: { from: "", to: "", label: "", hasPrev: false, hasNext: false },
  };
  loading: boolean = false;
  instanceLoadable = new LoadableMixIn(this);

  constructor() {
    makeAutoObservable(this);
  }

  get dataCount() {
    return this.visits.periodData.length;
  }

  setLoading(loading: boolean) {
    runInAction(() => {
      this.loading = loading;
    });
  }
  async setData(period: "week" | "month" | "year" | "all" = "month", offset: number = 0) {
    this.setLoading(true);
    try {
      const result = await universalServices.getData<{
        visits: VisitInterface;
      }>("visits", "get-data", {
        period: period,
        offset: offset,
      });

      if (result.success && result.data?.visits) {
        this._initVisits(result.data.visits);
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    } finally {
      this.setLoading(false);
    }
  }

  _initVisits(data: VisitInterface) {
    this.visits = data;
  }

  get chartData() {
    console.log("period", toJS(this.visits.period));
    console.log("periodData", toJS(this.visits.periodData));
    if (this.visits.period === "week") {
      return this.visits.periodData.map((item) => ({
        x: item.day,
        label: days[item.day - 1],
        value: item.count,
      }));
    }

    if (this.visits.period === "month") {
      return this.visits.periodData.map((item) => ({
        x: item.day,
        label: item.day.toString(),
        value: item.count,
      }));
    }

    if (this.visits.period === "year") {
      return this.visits.periodData.map((item) => ({
        x: item.month,
        label: months[item.month - 1],
        value: item.count,
      }));
    }

    if (this.visits.period === "all") {
      return this.visits.periodData.map((item) => ({
        x: item.year,
        label: item.year.toString(),
        value: item.count,
      }));
    }

    return [];
  }
}

export const visitStore = new VisitStore();
