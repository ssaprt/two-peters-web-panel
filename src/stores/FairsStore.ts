import { universalServices } from "@/services/UniversalServices";
import { Review } from "@/types/Reviews";
import { addNotification } from "@/utils/addNotification";
import { normalizePhone } from "@/utils/phoneNormalize";
import { makeAutoObservable, runInAction } from "mobx";
import { EachTag } from "./FormFair";
import { LoadableMixIn } from "./LoadableMixIn";
import { WaitingUtils } from "./WaitingUtils";

export interface ContentFairsTypes {
  id: number;
  tag: string;
  text: string;
  href: string;
  position: number;
}

export interface FairInterface {
  id: number;
  active: 0 | 1;
  date_start: string;
  date_end: string;
  title_article: string;
  img_article: string;
  address: string;
  price: number | null;
  content: ContentFairsTypes[];
}

export class Fair {
  id = 0;
  active: 0 | 1 = 1;
  date_start = "";
  date_end = "";
  title_article = "";
  img_article = "";
  address = "";
  price: number | null = null;
  content: ContentFairsTypes[] = [];
  cache?: number;

  constructor(data?: FairInterface) {
    if (data) {
      this.id = data.id;
      this.active = data.active;
      this.date_start = data.date_start;
      this.date_end = data.date_end;
      this.title_article = data.title_article;
      this.img_article = data.img_article;
      this.content = data.content;
      this.address = data.address;
      this.price = data.price;
    }

    makeAutoObservable(this);
  }
}

export class FairsStore {
  private _fairs: Fair[] = [];
  static path = "uploads/fairs/";
  static default = "uploads/fairs/default/default.jpg";
  instanceLoadable = new LoadableMixIn(this);
  reviews: Review[] = [];

  constructor() {
    makeAutoObservable(this);
  }

  get dataCount() {
    return this._fairs.length;
  }

  setReviews(reviews: Review[]) {
    runInAction(() => {
      this.reviews = reviews;
    });
  }

  get fairsWithReviews() {
    // Группируем отзывы по ID адреса
    const reviewsByFairs = this.reviews.reduce(
      (acc, review) => {
        if (!acc[review.entity_id]) {
          acc[review.entity_id] = [];
        }
        acc[review.entity_id].push(review);
        return acc;
      },
      {} as Record<number, Review[]>,
    );

    return this._fairs.map((fair) => ({
      ...fair,
      reviews: reviewsByFairs[fair.id] ?? [],
    }));
  }

  updateFair(data: FairInterface, imgfile: boolean) {
    const fair = this._fairs.find((f) => f.id === data.id);

    if (fair) {
      runInAction(() => {
        fair.title_article = data.title_article;
        fair.date_start = data.date_start;
        fair.date_end = data.date_end;
        fair.active = data.active;
        fair.img_article = data.img_article;
        fair.price = data.price;
        fair.address = data.address;
        fair.content = data.content;

        if (imgfile) {
          fair.cache = Date.now();
        }
      });
    } else {
      runInAction(() => {
        this._fairs.unshift(new Fair(data));
      });
    }
  }

  private _initFairs(fairs: FairInterface | FairInterface[]) {
    if (!fairs) return;

    runInAction(() => {
      this._fairs = Array.isArray(fairs) ? fairs.map((f) => new Fair(f)) : [new Fair(fairs)];
    });
  }

  removeFair(id: number | null) {
    runInAction(() => {
      this._fairs = this._fairs.filter((f) => f.id !== Number(id));
    });
  }

  async setData() {
    try {
      const result = await universalServices.getData<{ fairs: FairInterface[] }>("fairs", "get-fairs");

      if (result.success && result.data?.fairs) {
        this._initFairs(result.data.fairs);
      } else {
        addNotification({
          message: result.message || "Неизвестная ошибка при получении событий",
          type: "error",
        });
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  }

  getFairFromId(id: number): Fair | undefined {
    return this._fairs.find((fair) => fair.id === id);
  }

  async triggerActiveFair(id: number) {
    const el = this._fairs.find((f) => f.id === id);
    try {
      const res = await universalServices.getData("fairs", "trigger-active-fair", {
        id: id,
        active: el?.active === 1 ? 0 : 1,
      });
      if (res.success && el) {
        runInAction(() => {
          if (el.active === 1) {
            el.active = 0;
          } else {
            el.active = 1;
          }
        });
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  }

  get fairsMap(): Record<number, string> {
    return Object.fromEntries(this._fairs.map((f) => [f.id, f.title_article]));
  }

  clearFairs() {
    runInAction(() => {
      this._fairs = [];
    });
  }

  get fairs() {
    return this._fairs;
  }
}

export const fairsStore = new FairsStore();

interface FairsResponseProps {
  id: number;
  title_article: string;
  date_start: string;
  date_end: string;
  active: 0 | 1;
  img: string;
  img_file: File | null;
  address: string;
  price: number | null;
  tags: EachTag[];
  new_fair: boolean;
}

export class FairsUtils extends WaitingUtils {
  constructor() {
    super();
  }

  async setFairs(
    store: FairsResponseProps | { id: number },
    action: "add-fair" | "edit-fair" | "delete-fair",
  ): Promise<void> {
    //eslint-disable-next-line
    let fn: any;

    if ("title_article" in store) {
      //eslint-disable-next-line
      fn = async (data: FairsResponseProps): Promise<any> => {
        const fd = new FormData();

        if (data.img_file) {
          fd.append("img", data.img_file);
        }

        if (action !== "add-fair") {
          fd.append("id", String(data.id));
        }

        fd.append("title_article", data.title_article);
        fd.append("date_start", data.date_start);
        fd.append("date_end", data.date_end);
        fd.append("active", data.active ? "1" : "0");
        fd.append("address", data.address);
        fd.append("price", data.price !== null ? String(data.price) : "0");

        data.tags.forEach((tag, index) => {
          Object.entries(tag).forEach(([key, value]) => {
            let val = value;

            if (value !== null && value !== undefined) {
              if (tag.name === "tel" && key === "href") {
                val = normalizePhone(String(value));
              }

              fd.append(`tags[${index}][${key}]`, String(val));
            }
          });
        });

        const res = await universalServices.getData<{
          fair?: FairInterface;
        }>("fairs", action, fd);

        if (res.success && res.data?.fair) {
          fairsStore.updateFair(res.data.fair, !!data.img_file);
        }

        return res;
      };
    } else {
      //eslint-disable-next-line
      fn = async (data: { id: number }): Promise<any> => {
        const res = await universalServices.getData<{
          deleted_id: number;
        }>("fairs", action, data);

        if (res.success && res.data?.deleted_id) {
          fairsStore.removeFair(res.data.deleted_id);
        }

        return res;
      };
    }

    //eslint-disable-next-line
    this.setData(store as any, fn);
  }
}

export const fairsUtils = new FairsUtils();
