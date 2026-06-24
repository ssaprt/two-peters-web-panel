import { universalServices } from "@/services/UniversalServices";
import { Review } from "@/types/Reviews";
import { TourDTO, TourismBlock } from "@/types/ToursTypes";
import { addNotification } from "@/utils/addNotification";
import { makeAutoObservable, runInAction } from "mobx";
import { tourContentState } from "./ComponentsState/ToursContentState";
import { LoadableMixIn } from "./LoadableMixIn";
import { WaitingUtils } from "./WaitingUtils";

export class Tour {
  id = "0";
  title = "";
  address = "";
  active: 1 | 0 = 1;
  blocks: TourismBlock[] = [];
  images: string[] = [];
  reviews?: Review[];

  constructor(dto: TourDTO) {
    this.id = dto.id;
    this.title = dto.title;
    this.address = dto.address;
    this.active = dto.active;
    this.blocks = dto.blocks;
    this.images = dto.images;

    makeAutoObservable(this);
  }

  async switchVisibility(): Promise<void> {
    try {
      const result = await universalServices.getData<{ success: boolean }>("tours", "switch-visibility", {
        active: this.active,
        id: this.id,
      });

      if (result.success) {
        runInAction(() => {
          this.active = this.active === 1 ? 0 : 1;
        });
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  }
}

export class ToursStore {
  tours: Tour[] = [];
  loading = false;
  static PATH_TO_IMAGES = "uploads/tours/";
  instanceLoadable = new LoadableMixIn(this);
  reviews: Review[] = [];

  constructor() {
    makeAutoObservable(this);
  }

  get dataCount() {
    return this.tours.length;
  }

  setReviews(reviews: Review[]) {
    runInAction(() => {
      this.reviews = reviews;
    });
  }

  get toursWithReviews() {
    // Группируем отзывы по ID адреса
    const reviewsByTours = this.reviews.reduce(
      (acc, review) => {
        if (!acc[review.entity_id]) {
          acc[review.entity_id] = [];
        }
        acc[review.entity_id].push(review);
        return acc;
      },
      {} as Record<number, Review[]>,
    );

    return this.tours.map((tour) => ({
      ...tour,
      reviews: reviewsByTours[Number(tour.id)] ?? [],
    }));
  }

  async setData() {
    this.loading = true;

    try {
      const res = await universalServices.getData<{
        tours: {
          id: string;
          title: string;
          address: string;
          active: 1 | 0;
          images: string;
          blocks: unknown;
        }[];
      }>("tours", "get-tours");

      if (res.success && res.data) {
        runInAction(() => {
          this.tours = res.data!.tours.map((t) => {
            let parsedBlocks = t.blocks;

            if (typeof t.blocks === "string") {
              parsedBlocks = JSON.parse(t.blocks);
            }

            return new Tour({
              id: t.id,
              title: t.title,
              address: t.address,
              active: t.active,
              blocks: parsedBlocks as TourismBlock[],
              images: JSON.parse(t.images),
            });
          });
        });
      } else {
        addNotification({ message: res.message, type: "error" });
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    } finally {
      runInAction(() => {
        this.loading = false;
      });
    }
  }

  updateTour(data: TourDTO, action: "add" | "edit" | "delete"): void {
    //eslint-disable-next-line
    const parse = (val: any) => {
      if (typeof val === "string") {
        try {
          return JSON.parse(val);
        } catch {
          return [];
        }
      }
      return val;
    };

    const normalized = {
      ...data,
      blocks: parse(data.blocks),
      images: parse(data.images),
    };

    const existing = this.tours.find((t) => t.id === data.id);

    runInAction(() => {
      if (action === "add") {
        this.tours.push(new Tour(normalized));
        return;
      }

      if (action === "edit") {
        if (existing) {
          existing.title = normalized.title;
          existing.address = normalized.address;
          existing.active = normalized.active;
          existing.blocks = normalized.blocks;
          existing.images = normalized.images;
        }
        return;
      }

      if (action === "delete") {
        this.tours = this.tours.filter((t) => t.id !== data.id);
      }
    });
  }
}

export const toursStore = new ToursStore();

class ToursUtils extends WaitingUtils {
  constructor() {
    super();
  }

  async setTour(
    store: typeof tourContentState | { id: string },
    action: "add-tour" | "edit-tour" | "delete-tour",
  ): Promise<void> {
    try {
      tourContentState.setMinimalize(true);
      //eslint-disable-next-line
      let actionFn: any;

      const actionStore = action === "add-tour" ? "add" : action === "edit-tour" ? "edit" : "delete";

      // -------------------------
      // ADD / EDIT
      // -------------------------
      if (store === tourContentState) {
        //eslint-disable-next-line
        actionFn = async (data: typeof tourContentState): Promise<any> => {
          const formData = data.toFormData();

          const res = await universalServices.getData<{
            tour?: {
              id: string;
              title: string;
              address: string;
              active: 0 | 1;
              //eslint-disable-next-line
              blocks: any;
              images: string[];
            };
          }>("tours", action, formData);

          if (res.success && res.data) {
            if (res.data.tour) {
              toursStore.updateTour(res.data.tour, actionStore);
            }
          }

          return res;
        };
      } else {
        // -------------------------
        // DELETE
        // -------------------------
        //eslint-disable-next-line
        actionFn = async (data: { id: string }): Promise<any> => {
          const res = await universalServices.getData<{ deleted_id: string }>("tours", action, data);

          if (res.success && res.data) {
            if (res.data.deleted_id) {
              toursStore.updateTour(
                //eslint-disable-next-line
                { id: res.data.deleted_id } as any,
                "delete",
              );
            }
          }

          return res;
        };
      }

      //eslint-disable-next-line
      this.setData<typeof tourContentState | { id: string }, (data: typeof tourContentState) => Promise<any>>(
        store,
        actionFn,
      );
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  }
}

export const toursUtils = new ToursUtils();
