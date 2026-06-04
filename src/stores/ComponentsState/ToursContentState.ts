import { makeAutoObservable } from "mobx";
import { TourBlock, TourDTO, TourismBlock } from "../../types/ToursTypes";
import { FullOverlayModalsControl } from "../FullOverlayModalsControl";
import { UsersPermissions } from "@/types/Permissions.interface";
import { permissionsStore } from "../PermissionsStore";
import { addNotification } from "@/utils/addNotification";

type ImageItem = {
  id: string;
  serverPath?: string;
  file?: File;
  preview?: string;
  clear?: () => void;
};
type BaseFields = "id" | "title" | "address" | "active";

type NewDTO = Omit<TourDTO, "images"> & { images: ImageItem[] };

class TourContentState {
  tour: NewDTO = {
    id: "0",
    title: "",
    address: "",
    active: 1,
    blocks: [{ type: "booking", id: this.getId(), data: { phone: "", text: "" } }],
    images: [],
  };
  modal: FullOverlayModalsControl = new FullOverlayModalsControl();
  ACTION: "add" | "edit" | "delete" | null = null;
  MINIMALIZE = false;
  private _ERRORS: string[] = [];

  get PERMISSIONS(): UsersPermissions {
    return permissionsStore.getPermissions("tours");
  }

  constructor() {
    makeAutoObservable(this);
  }

  pushErrors = () => {
    this._ERRORS.forEach((error) => addNotification({ message: error, type: "error" }));
  };

  setError(error: string) {
    if (!this._ERRORS.includes(error)) {
      this._ERRORS.push(error);
    }
  }

  // ---------------- UTILS ----------------

  toFormData(): FormData {
    const formData = new FormData();
    const data = this.clearTour;

    if (!data) return formData;

    // -------------------------
    // 1. Простые поля (типизировано)
    // -------------------------
    const baseFields: BaseFields[] = ["id", "title", "address", "active"];

    baseFields.forEach((key) => {
      const value = data[key];
      if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    });

    // -------------------------
    // 2. blocks (строго типизировано)
    // -------------------------
    data.blocks.forEach((block, index) => {
      formData.append(`blocks[${index}][type]`, block.type);
      formData.append(`blocks[${index}][data]`, JSON.stringify(block.data));
    });

    // -------------------------
    // 3. images (с File)
    // -------------------------
    data.images.forEach((img, index) => {
      formData.append(`images[${index}][id]`, img.id);

      if (img.file instanceof File) {
        formData.append(`images[${index}][file]`, img.file);
      }

      if (img.serverPath) {
        formData.append(`images[${index}][serverPath]`, img.serverPath);
      }
    });

    return formData;
  }

  get clearTour() {
    const generalData = {
      id: this.tour.id,
      title: this.tour.title,
      address: this.tour.address,
      active: this.tour.active,
    };
    //eslint-disable-next-line
    const images = this.tour.images.map(({ preview, ...images }) => images);

    return {
      ...generalData,
      blocks: this.tour.blocks, // 👈 без stringify
      images,
    };
  }

  private getId() {
    const generateUUID = (): string => {
      if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
      }

      // Fallback: ручная генерация UUID v4
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    };

    return generateUUID();
  }

  // ---------------- ACTION ----------------

  action = (action: "add" | "edit" | "delete" | null, tour?: TourDTO) => {
    this.clear();
    this.ACTION = action;

    if (action !== null) {
      if (action === "edit" || action === "delete") {
        this.initTour(tour);
      }
      this.modal.isOpen();
      return;
    }

    this.modal.isHide();
    this.clear();
  };

  // ---------------- INIT ----------------

  initTour = (tour?: TourDTO) => {
    if (!tour) return;

    this.tour = {
      id: tour.id.toString(),
      title: tour.title,
      address: tour.address,
      active: tour.active,
      blocks: tour.blocks.map((b) => {
        if (b.type === "tour") {
          return {
            ...b,
            data: {
              ...b.data,
              //eslint-disable-next-line
              features: b.data.features.map((f: any) =>
                typeof f === "string" ? { id: this.getId(), text: f } : { ...f, id: f.id ?? this.getId() },
              ),
            },
          };
        }

        if (b.type === "additional") {
          return {
            ...b,
            data: {
              ...b.data,
              //eslint-disable-next-line
              items: b.data.items.map((item: any) => ({
                id: item.id ?? this.getId(),
                text: item.text ?? "",
                price: item.price ?? "",
              })),
            },
          };
        }

        return { ...b };
      }),
      images: tour.images.map((img) => ({
        id: this.getId(),
        serverPath: img,
      })),
    };
  };

  // ---------------- FIELDS ----------------

  setAnyField = (key: string, value: unknown) => {
    //eslint-disable-next-line
    (this.tour as any)[key] = value;
  };

  setBlockField = (blockId: string, key: string, value: unknown) => {
    const block = this.tour.blocks.find((b) => b.id === blockId);
    if (block) {
      //eslint-disable-next-line
      (block.data as any)[key] = value;
    }
  };

  // ---------------- IMAGES ----------------

  addImage = (file: File, preview?: string | null, clear: () => void = () => {}) => {
    this.tour.images.unshift({
      id: this.getId(),
      file,
      preview: preview ?? undefined,
      clear: clear,
    });
  };

  deleteImage = (id: string) => {
    const findingImage = this.tour.images.find((img) => img.id === id);
    if (findingImage) {
      findingImage.clear?.();
    }
    this.tour.images = this.tour.images.filter((img) => img.id !== id);
  };

  // ---------------- BLOCKS ----------------

  deleteBlock = (id: string) => {
    this.tour.blocks = this.tour.blocks.filter((b) => b.id !== id);
  };

  addNewSet = () => {
    const maxId = Math.max(0, ...this.tour.blocks.map((b) => Number(b.id)).filter((id) => !isNaN(id)));
    const nextId = (maxId + 1).toString();

    this.tour.blocks.push({
      id: nextId,
      type: "tour",
      data: {
        title: "",
        price: "",
        features: [],
      },
    });
  };

  addAdditional = () => {
    const maxId = Math.max(0, ...this.tour.blocks.map((b) => Number(b.id)).filter((id) => !isNaN(id)));
    const nextId = (maxId + 1).toString();

    this.tour.blocks.push({
      id: nextId,
      type: "additional",
      data: {
        title: "",
        items: [],
      },
    });
  };

  get additionalBlock() {
    return this.tour.blocks.find((b) => b.type === "additional");
  }

  deleteAdditional = (id: string) => {
    this.tour.blocks = this.tour.blocks.filter((b) => b.id !== id);
  };

  addParametrAdditional = () => {
    const block = this.additionalBlock;
    if (block) {
      block.data.items.push({
        id: this.getId(),
        text: "",
        price: "",
      });
    }
  };

  // ---------------- FEATURES ----------------

  isTourBlock(block: TourismBlock): block is TourBlock {
    return block.type === "tour";
  }

  addFeature = (blockId: string) => {
    const block = this.tour.blocks.find((b) => b.id === blockId);

    if (block && this.isTourBlock(block)) {
      block.data.features.push({
        id: this.getId(),
        text: "",
      });
    }
  };

  setFeature = (blockId: string, featureId: string, value: string) => {
    const block = this.tour.blocks.find((b) => b.id === blockId);

    if (block && this.isTourBlock(block)) {
      const feature = block.data.features.find((f) => f.id === featureId);
      if (feature) feature.text = value;
    }
  };

  deleteFeature = (blockId: string, featureId: string) => {
    const block = this.tour.blocks.find((b) => b.id === blockId);

    if (block && this.isTourBlock(block)) {
      block.data.features = block.data.features.filter((f) => f.id !== featureId);
    }
  };

  // ---------------- ADDITIONAL ITEMS ----------------

  addItem = () => {
    const block = this.tour.blocks.find((b) => b.type === "additional");

    if (block) {
      block.data.items.push({
        id: this.getId(),
        text: "",
        price: "",
      });
    }
  };

  setItem = (id: string, key: string, value: string) => {
    const block = this.tour.blocks.find((b) => b.type === "additional");

    if (block) {
      const item = block.data.items.find((i) => i.id === id);
      //eslint-disable-next-line
      if (item) (item as any)[key] = value;
    }
  };

  deleteItem = (id: string) => {
    const block = this.tour.blocks.find((b) => b.type === "additional");

    if (block) {
      block.data.items = block.data.items.filter((i) => i.id !== id);
    }
  };

  setBooking = (phone: string) => {
    const block = this.tour.blocks.find((b) => b.type === "booking");
    if (block) {
      block.data.phone = phone;
      block.data.text = `Бронь: ${phone}`;
    }
  };

  clearErrors = () => {
    this._ERRORS = [];
  };

  // ---------------- UI ----------------

  setMinimalize = (value: boolean) => {
    this.MINIMALIZE = value;
  };

  clear = () => {
    this.tour = {
      id: "0",
      title: "",
      address: "",
      active: 1,
      blocks: [{ type: "booking", id: this.getId(), data: { phone: "", text: "" } }],
      images: [],
    };

    this.ACTION = null;
    this.MINIMALIZE = false;
    this._ERRORS = [];
  };
}

export const tourContentState = new TourContentState();
