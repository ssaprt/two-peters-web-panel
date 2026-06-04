import { TableSelectProps } from "@/types/Awards.interface";
import { makeAutoObservable, runInAction, reaction } from "mobx";
import { productsStore } from "./ProductsStore";
import { universalServices } from "@/services/UniversalServices";
import { addNotification } from "@/utils/addNotification";

export class Award {
  id: number = 0;
  name: string = "";
  fair_id: number = 0;
  wine_id: number = 0;
  image_award: string = "";
  cashe?: number = Date.now();
  new_award?: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }
}

export class Awards {
  awards: Award[] = [];
  static path: string = "/uploads/awards/";
  static defaultImage = "/uploads/awards/default/award.svg";

  constructor() {
    makeAutoObservable(this);

    reaction(
      () => this.awards,
      (awards) => {
        productsStore.setAwards(awards);
      },
    );
  }

  private _setAwards = (awards: Award[]): void => {
    runInAction(() => {
      const map = new Map<number, Award>();

      this.awards.forEach((award) => {
        map.set(award.id, award);
      });

      awards.forEach((award) => {
        map.set(award.id, {
          ...map.get(award.id),
          ...award,
        });
      });

      this.awards = Array.from(map.values());
    });
  };

  getAwards = async ({ field, ids }: TableSelectProps): Promise<void> => {
    try {
      ///awards.php?action=get-awards
      const result = await universalServices.getData<{ awards: Award[] }>("awards", "get-awards", {
        field,
        ids,
      });

      if (result.success && result.data) {
        this._setAwards(result.data.awards);
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  };

  clear() {
    runInAction(() => {
      this.awards = [];
    });
  }
}

export const awardsStore = new Awards();
