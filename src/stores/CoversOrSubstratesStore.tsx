import { makeAutoObservable, runInAction } from "mobx";
import { universalServices } from "@/services/UniversalServices";
import { addNotification } from "@/utils/addNotification";

export interface InstanceConfig {
  filename: string;
  id: number;
  type: "cover" | "substrate";
}

export class InstanceSubstrateOrCover {
  id: number;
  filename: string;
  path: string;
  type: "cover" | "substrate";

  constructor(config: InstanceConfig) {
    this.id = config.id;
    this.filename = config.filename;
    this.type = config.type;
    this.path =
      config.type === "cover" ? "uploads/categories/default_cover/" : "uploads/categories/default_substrate/";
    makeAutoObservable(this);
  }
}

export class CoversOrSubstratesStore {
  static exampleProduct: string = "uploads/products/default/product.png";
  instances: InstanceSubstrateOrCover[] = [];
  readonly type: "substrate" | "cover";
  canAction: boolean | undefined = undefined;

  constructor(type: "substrate" | "cover") {
    this.type = type;

    makeAutoObservable(this);
  }

  async initInstances() {
    const action = this.type === "substrate" ? "get-substrates" : "get-covers";
    this.setCanAction(undefined);
    try {
      const res = await universalServices.getData<{ instances: { id: number; filename: string }[] }>(
        "covers_and_substrates",
        action,
      );

      if (res.success && res.data) {
        runInAction(() => {
          this.instances = res
            .data!.instances.map(
              (item) =>
                new InstanceSubstrateOrCover({
                  ...item,
                  type: this.type,
                }),
            )
            .sort((a, b) => b.id - a.id);
        });
        this.setCanAction(true);
      } else {
        addNotification({ message: res.message, type: "error" });
        this.setCanAction(false);
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
      this.setCanAction(false);
    }
  }

  setCanAction(canAction: boolean | undefined) {
    runInAction(() => {
      this.canAction = canAction;
    });
  }

  get getCanAction() {
    return this.canAction;
  }

  async deleteInstance(filename: string) {
    const action = this.type === "substrate" ? "delete-substrate" : "delete-cover";
    this.setCanAction(undefined);
    try {
      const res = await universalServices.getData<{ instance: { id: number; filename: string } }>(
        "covers_and_substrates",
        action,
        { filename },
      );
      if (res.success && res.data) {
        runInAction(() => {
          this.instances = this.instances.filter((i) => i.filename !== filename);
        });
        addNotification({ message: res.message, type: "success" });
        this.setCanAction(true);
      } else {
        addNotification({ message: res.message, type: "error" });
        this.setCanAction(false);
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
      this.setCanAction(false);
    }
  }

  async addInstance(file: File) {
    if (!file) return;
    const action = this.type === "substrate" ? "add-substrate" : "add-cover";
    const formData = new FormData();
    formData.append(this.type, file);

    try {
      const res = await universalServices.getData<{ instance: { id: number; filename: string } }>(
        "covers_and_substrates",
        action,
        formData,
      );

      if (res.success && res.data?.instance) {
        runInAction(() => {
          const instanceData = res.data!.instance;
          const newInstance = new InstanceSubstrateOrCover({
            ...instanceData,
            type: this.type,
          });

          if (!this.instances.some((s) => s.filename === newInstance.filename)) {
            this.instances.push(newInstance);
            this.instances.sort((a, b) => b.id - a.id);
          }
        });
      } else {
        addNotification({ message: res.message, type: "error" });
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  }
}

export const coversStore = new CoversOrSubstratesStore("cover");
export const substratesStore = new CoversOrSubstratesStore("substrate");
