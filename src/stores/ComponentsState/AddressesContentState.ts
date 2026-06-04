import { makeAutoObservable, reaction, runInAction } from "mobx";
import { AddressTypes, addressesStore } from "../AddressesStore";
import { FullOverlayModalsControl } from "../FullOverlayModalsControl";
import { fairsStore } from "../FairsStore";
import { UsersPermissions } from "@/types/Permissions.interface";
import { permissionsStore } from "../PermissionsStore";

class AddressesContentState {
  CURRENT_ADDRESS: AddressTypes | undefined = undefined;
  modal: FullOverlayModalsControl = new FullOverlayModalsControl();
  modalList: FullOverlayModalsControl = new FullOverlayModalsControl();
  MINIMALIZE: boolean = false;
  //permissions - сделан геттером для реактивности
  get PERMISSIONS_ADDRESSES(): UsersPermissions {
    return permissionsStore.getPermissions("addresses");
  }
  //eslint-disable-next-line
  FILTERED: any[] = [];

  constructor() {
    makeAutoObservable(this);

    reaction(
      () => ({
        fairsIds: this.CURRENT_ADDRESS?.fairs_ids ?? [],
      }),
      ({ fairsIds }) => {
        runInAction(() => {
          this.FILTERED = fairsIds.length
            ? fairsStore.fairs.filter((f) => !fairsIds.includes(f.id)).map((f) => f.id)
            : fairsStore.fairs.map((f) => f.id);
        });
      },
    );

    reaction(
      () => this.FILTERED,
      (action) => {
        runInAction(() => {
          if (action.length === 0) {
            this.modalList.isHide();
          }
        });
      },
    );
  }

  setMinimalize = (value: boolean) => {
    runInAction(() => {
      this.MINIMALIZE = value;
    });
  };

  setCurrentAddress(address?: AddressTypes) {
    this.setMinimalize(false);
    runInAction(() => {
      this.CURRENT_ADDRESS = Object.assign({}, address) || {
        id: 0,
        name: "",
        general: 0,
        active: 1,
        city: "",
        address: "",
        description: "",
        type_address: "",
        phone_address: "",
        img_address: "",
        fairs_ids: [],
        days: Array.from({ length: 7 }, (_, i) => ({
          id: 0,
          day: i + 1,
          start: "10:00",
          end: "22:00",
          address_id: 0,
          day_off: 0,
        })),
        timezone: "",
      };
    });
  }

  helper = (action: "add" | "edit" | "delete" | "show_fairs" | null) => {
    addressesStore.setCurrentAction(action);
    if (action === null) {
      this.modal.isHide();
    } else {
      this.modal.isOpen();
    }
  };

  handleActionFair = (fairId: number) => {
    if (!this.CURRENT_ADDRESS) return;

    const currentFairsIds = this.CURRENT_ADDRESS.fairs_ids || [];
    const isFairPresent = currentFairsIds.includes(fairId);

    const nextFairsIds = isFairPresent
      ? currentFairsIds.filter((id) => id !== fairId)
      : [...currentFairsIds, fairId];

    runInAction(() => {
      if (this.CURRENT_ADDRESS) {
        // Create a new array to ensure MobX detects the change
        this.CURRENT_ADDRESS.fairs_ids = Array.from(nextFairsIds);
      }
    });
  };
}

export const addressesContentState = new AddressesContentState();
