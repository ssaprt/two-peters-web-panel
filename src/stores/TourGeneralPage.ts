import { ContentBlock } from "@/types/TourGeneralPage.interface";
import { makeAutoObservable, reaction, runInAction } from "mobx";
import { FullOverlayModalsControl } from "./FullOverlayModalsControl";
import { WaitingUtils } from "./WaitingUtils";
import { universalServices } from "@/services/UniversalServices";
import { LoadableMixIn } from "./LoadableMixIn";
import { addNotification } from "@/utils/addNotification";

function isPairKey(key: string): key is "firstPair" | "secondPair" {
  return key === "firstPair" || key === "secondPair";
}

class TourGeneralPage {
  tour = {} as ContentBlock;
  dataForSave = {} as ContentBlock;
  PATH: string = "uploads/tour_general_page/";
  imagesState: (File | null)[] = [null, null, null, null, null];
  modal: FullOverlayModalsControl = new FullOverlayModalsControl();
  MINIMALIZE: boolean = false;
  instanceLoadable = new LoadableMixIn(this);

  constructor() {
    makeAutoObservable(this);

    reaction(
      () => this.modal.openModal,
      (open) => {
        if (open) {
          this.clearModal();
          this.dataForSave = JSON.parse(JSON.stringify(this.tour));
        } else {
          this.clearModal();
        }
      },
    );
  }

  get dataCount() {
    return Object.keys(this.tour).length;
  }

  clearModal = () => {
    this.imagesState = [null, null, null, null, null];
    this.MINIMALIZE = false;
  };

  setMinimalize() {
    this.MINIMALIZE = true;
  }

  setData = async () => {
    try {
      const res = await fetch("uploads/tour_general_page/general-page-tour.json");
      const data: ContentBlock = await res.json();

      runInAction(() => {
        this.tour = data;
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  };

  get data() {
    return this.tour;
  }

  getImage = (stringKey: string, position?: number) => {
    if (isPairKey(stringKey) && position !== undefined) {
      return this.tour[stringKey][position].image;
    }
    return this.tour.finalImage.image;
  };

  updateImage = (id: number, file: File | null) => {
    this.imagesState[id - 1] = file;
  };

  setTitle = (key: "textTop" | "textBottom" | "textMiddle", value: string) => {
    if (["textTop", "textBottom", "textMiddle"].includes(key)) {
      this.dataForSave[key] = value;
    }
  };

  setCaption = (stringKey: string, position: number, value: string) => {
    if (isPairKey(stringKey) && position !== undefined) {
      this.dataForSave[stringKey][position].caption = value;
    }
  };

  clear = () => {
    this.imagesState = [null, null, null, null, null];
    this.dataForSave = {} as ContentBlock;
    this.tour = {} as ContentBlock;
  };
}

export const tourGeneralPage = new TourGeneralPage();

class TourGeneralPageUtils extends WaitingUtils {
  constructor() {
    super();
  }

  save = async (): Promise<void> => {
    try {
      tourGeneralPage.setMinimalize();
      //eslint-disable-next-line
      const fn = async (): Promise<any> => {
        const formData = new FormData();
        formData.append("data", JSON.stringify(tourGeneralPage.dataForSave));
        const map = [
          ["firstPair_0", tourGeneralPage.imagesState[0]],
          ["firstPair_1", tourGeneralPage.imagesState[1]],
          ["secondPair_0", tourGeneralPage.imagesState[2]],
          ["secondPair_1", tourGeneralPage.imagesState[3]],
          ["finalImage", tourGeneralPage.imagesState[4]],
        ];

        map.forEach(([key, file]) => {
          if (file) {
            formData.append(`images[${key}]`, file);
          }
        });

        const res = await universalServices.getData<{ success: boolean; error: string; tour: ContentBlock }>(
          "tours",
          "save",
          formData,
          "post",
        );

        if (!res.success || !res.data) {
          addNotification({ message: res.message, type: "error" });
          return;
        }

        runInAction(() => {
          tourGeneralPage.tour = res.data?.tour as ContentBlock;
        });

        return res;
      };

      this.setData(tourGeneralPage.dataForSave, fn);
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  };
}

export const tourGeneralPageUtils = new TourGeneralPageUtils();
