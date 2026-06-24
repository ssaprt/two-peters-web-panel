import { universalServices } from "@/services/UniversalServices";
import { addNotification } from "@/utils/addNotification";
import { makeAutoObservable, runInAction } from "mobx";
import { LoadableMixIn } from "./LoadableMixIn";

export type ReviewOptions = {
  senderAddress: string;
  senderPassword: string;
  telegramBotToken: string;
  telegramChatId: string;
};

export class ReviewsOptionsStore {
  senderAddress: string = "";
  senderPassword: string = "";
  telegramBotToken: string = "";
  telegramChatId: string = "";
  instanceLoadable = new LoadableMixIn(this);

  waitData: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  get dataCount() {
    return this.senderAddress.length;
  }

  private _initReviews(options: ReviewOptions) {
    if (!options) return;

    runInAction(() => {
      this.senderAddress = options.senderAddress;
      this.senderPassword = options.senderPassword;
      this.telegramBotToken = options.telegramBotToken;
      this.telegramChatId = options.telegramChatId;
    });
  }

  async setData() {
    try {
      const result = await universalServices.getData<{ options: ReviewOptions }>(
        "reviews-options",
        "get-options",
      );
      console.log(result);

      if (result.success && result.data?.options) {
        this._initReviews(result.data.options);
      } else {
        addNotification({
          message: result.message || "Неизвестная ошибка при получении параметров",
          type: "error",
        });
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  }

  async setOptions(options: ReviewOptions) {
    runInAction(() => {
      this.waitData = true;
    });

    try {
      const result = await universalServices.getData("reviews-options", "set-options", options);
      if (result.success) {
        this._initReviews(options);
        addNotification({
          message: result.message,
          type: "success",
        });
      } else {
        addNotification({
          message: result.message || "Неизвестная ошибка при сохранении параметров",
          type: "error",
        });
      }

      runInAction(() => {
        this.waitData = false;
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
      runInAction(() => {
        this.waitData = false;
      });
    }
  }
}

export const reviewsOptionsStore = new ReviewsOptionsStore();
