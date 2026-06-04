import { makeAutoObservable, runInAction } from "mobx";
import { Product } from "../ProductsStore";
import { UsersPermissions } from "@/types/Permissions.interface";
import { permissionsStore } from "../PermissionsStore";
import { FullOverlayModalsControl } from "../FullOverlayModalsControl";

class ProductContentState {
  //delete state
  DELETE_ACTION: boolean = false;
  //delete ID
  DELETE_ID: number | null = null;
  //active product
  ACTIVE_PRODUCT: "create" | Product | "create" | null = null;
  //permissions
  PERMISSIONS_PRODUCT: UsersPermissions = permissionsStore.getPermissions("wines");

  modal: FullOverlayModalsControl = new FullOverlayModalsControl();

  constructor() {
    makeAutoObservable(this);
  }

  setActiveProduct = (product: "create" | Product | null) =>
    runInAction(() => (this.ACTIVE_PRODUCT = product));

  setDeleteID = (id: number | null) => runInAction(() => (this.DELETE_ID = id));

  setDeleteAction = (action: boolean) => runInAction(() => (this.DELETE_ACTION = action));

  handleAction = (action: "edit" | "delete" | "add" | "switchVisible" | "switchBuy", product?: Product) => {
    runInAction(() => {
      if (["switchVisible", "switchBuy"].includes(action)) {
        return;
      }

      switch (action) {
        case "edit":
          this.DELETE_ACTION = false;
          this.ACTIVE_PRODUCT = product || null;
          break;
        case "add":
          this.DELETE_ACTION = false;
          this.ACTIVE_PRODUCT = "create";
          break;
        case "delete":
          this.ACTIVE_PRODUCT = null;
          this.DELETE_ACTION = true;
          this.DELETE_ID = product?.id || null;
          break;
      }

      this.modal.isOpen();
    });
  };
}

export const productContentState = new ProductContentState();
