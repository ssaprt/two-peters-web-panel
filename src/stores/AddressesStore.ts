import { universalServices } from "@/services/UniversalServices";
import { Review } from "@/types/Reviews";
import { addNotification } from "@/utils/addNotification";
import { makeAutoObservable, runInAction } from "mobx";
import { addressesContentState } from "./ComponentsState/AddressesContentState";
import { LoadableMixIn } from "./LoadableMixIn";
import { WaitingUtils } from "./WaitingUtils";

export interface DayTypes {
  id: number;
  day: number;
  start: string;
  end: string;
  address_id: number;
  day_off: 0 | 1;
}

export class Day {
  id: number = 0;
  // день недели
  day: number = 0;
  // время
  start: string = "";
  // время
  end: string = "";
  // id адреса
  address_id: number = 0;
  // день выходной
  day_off: 0 | 1 = 0;

  constructor(id: number, day: number, start: string, end: string, address_id: number, day_off: 0 | 1 = 0) {
    this.id = id || Date.now();
    this.day = day;
    this.start = start;
    this.end = end;
    this.address_id = address_id;
    this.day_off = day_off;

    makeAutoObservable(this);
  }
}

export interface AddressTypes {
  // id: number
  id: number;
  // name: название магазина
  name: string;
  // адрес винодельни
  general: 0 | 1;
  // активен ли адрес
  active: 0 | 1;
  // город
  city: string;
  // address: адрес магазина
  address: string;
  //описание магазина
  description: string;
  //тип адреса
  type_address: string;
  //телефон
  phone_address: string;
  //изображение
  img_address: string;
  reviews?: Review[];
  //связанные события
  fairs_ids: number[];
  //связанные дни
  days: DayTypes[];
  // зона
  timezone: string;
  cache?: number;
}

export class Address {
  // id: number
  id: number = 0;
  // name: название магазина
  name: string = "";
  // адрес винодельни
  general: 0 | 1 = 0;
  // активен ли адрес
  active: 0 | 1 = 1;
  // город
  city: string = "";
  // address: адрес магазина
  address: string = "";
  //описание магазина
  description: string = "";
  //тип адреса
  type_address: string = "";
  //телефон
  phone_address: string = "";
  //изображение
  img_address: string = "";
  //связанные события
  fairs_ids: number[] = [];
  reviews: Review[] = [];
  //связанные дни
  days: Day[] = [];
  //timezone
  timezone: string = "";
  cache?: number;

  constructor({ ...data }: AddressTypes) {
    this.id = data.id;
    this.name = data.name;
    this.general = data.general;
    this.active = data.active;
    this.city = data.city;
    this.address = data.address;
    this.description = data.description;
    this.type_address = data.type_address;
    this.phone_address = data.phone_address;
    this.img_address = data.img_address;
    this.fairs_ids = data.fairs_ids || [];
    this.days = data.days.map((d) => new Day(Date.now() || d.id, d.day, d.start, d.end, data.id, d.day_off));
    this.timezone = data.timezone || "";
    makeAutoObservable(this);
  }
}

export class AddressesStore {
  CURRENT_ACTION: "add" | "edit" | "delete" | "info" | "show_fairs" | null = null;
  static readonly path: string = "uploads/addresses/";
  static readonly defaultImage: string = "/uploads/addresses/default/address.jpg";
  private _addresses: Address[] = [];
  instanceLoadable = new LoadableMixIn(this);
  reviews: Review[] = [];

  constructor() {
    makeAutoObservable(this);
  }

  get dataCount() {
    return this._addresses.length;
  }

  updateAddress(data: AddressTypes, imgfile: boolean) {
    const address = this._addresses.find((a) => a.id === data.id);

    if (address) {
      runInAction(() => {
        address.name = data.name;
        address.general = data.general;
        address.active = data.active;
        address.city = data.city;
        address.address = data.address;
        address.description = data.description;
        address.type_address = data.type_address;
        address.phone_address = data.phone_address;
        address.img_address = data.img_address;
        address.fairs_ids = data.fairs_ids;
        address.days = data.days;
        address.timezone = data.timezone;

        if (imgfile) {
          // Trigger re-render with cache if needed
          address.cache = Date.now();
        }
      });
    } else {
      runInAction(() => {
        this._addresses.unshift(new Address(data));
      });
    }
  }

  setReviews(reviews: Review[]) {
    runInAction(() => {
      this.reviews = reviews;
    });
  }

  get addressesWithReviews() {
    // Группируем отзывы по ID адреса
    const reviewsByAddress = this.reviews.reduce(
      (acc, review) => {
        if (!acc[review.entity_id]) {
          acc[review.entity_id] = [];
        }
        acc[review.entity_id].push(review);
        return acc;
      },
      {} as Record<number, Review[]>,
    );

    return this._addresses.map((address) => ({
      ...address,
      reviews: reviewsByAddress[address.id] ?? [],
    }));
  }

  private _initAddresses(addresses: AddressTypes | AddressTypes[]) {
    if (!addresses) return;

    runInAction(() => {
      this._addresses = Array.isArray(addresses)
        ? addresses.map((a) => new Address(a))
        : [new Address(addresses)];
    });
  }

  removeAddress(id: number | null) {
    runInAction(() => {
      this._addresses = this._addresses.filter((a) => a.id !== Number(id));
    });
  }

  async setData() {
    try {
      const result = await universalServices.getData<{ addresses: AddressTypes[] }>(
        "addresses",
        "get-addresses",
      );

      if (result.success && result.data?.addresses) {
        this._initAddresses(result.data.addresses);
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  }

  async toggleActiveAddress(id: number) {
    const address = this._addresses.find((a) => a.id === id);
    try {
      const res = await universalServices.getData("addresses", "trigger-active-address", {
        id,
        active: address?.active === 1 ? 0 : 1,
      });

      if (res.success) {
        runInAction(() => {
          if (address) {
            address.active = address.active === 1 ? 0 : 1;
          }
        });
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  }

  getAddressFromId(id: number): Address | undefined {
    return this._addresses.find((address) => address.id === id);
  }

  get addresses() {
    return this._addresses;
  }

  get getListAddresses() {
    return this._addresses.slice().reverse();
  }

  setCurrentAction(action: "add" | "edit" | "delete" | "info" | "show_fairs" | null) {
    this.CURRENT_ACTION = action;
  }

  findAddress(id: number) {
    return this._addresses.find((address) => address.id === id);
  }

  clearAddresses() {
    runInAction(() => {
      this._addresses = [];
    });
  }
}

export const addressesStore = new AddressesStore();

interface AddressResponseProps {
  id: number;
  name: string;
  general: 0 | 1;
  active: 0 | 1;
  city: string;
  address: string;
  description: string;
  type_address: string;
  phone_address: string;
  img_address: string;
  fairs_ids: number[];
  days: DayTypes[];
  timezone: string;
  img_file: File | null;
  new_address: boolean;
}

export class AddressUtils extends WaitingUtils {
  constructor() {
    super();
  }

  async setAddress(
    store: AddressResponseProps | { id: number },
    action: "add-address" | "edit-address" | "delete-address",
  ): Promise<void> {
    addressesContentState.setMinimalize(true);
    //eslint-disable-next-line
    let fn: any;

    if ("name" in store) {
      //eslint-disable-next-line
      fn = async (data: AddressResponseProps): Promise<any> => {
        const fd = new FormData();

        if (data.img_file) {
          fd.append("img", data.img_file);
        }

        if (action !== "add-address") {
          fd.append("id", String(data.id));
        }

        fd.append("name", data.name);
        fd.append("general", String(data.general));
        fd.append("active", String(data.active));
        fd.append("city", data.city);
        fd.append("address", data.address);
        fd.append("description", data.description);
        fd.append("type_address", data.type_address);
        fd.append("phone_address", data.phone_address);
        fd.append("img_address", data.img_address);
        fd.append("fairs_ids", JSON.stringify(data.fairs_ids));
        fd.append("days", JSON.stringify(data.days));
        fd.append("timezone", data.timezone);

        const res = await universalServices.getData<{
          address?: AddressTypes;
        }>("addresses", action, fd);

        if (res.success && res.data?.address) {
          addressesStore.updateAddress(res.data.address, !!data.img_file);
        }

        return res;
      };
    } else {
      //eslint-disable-next-line
      fn = async (data: { id: number }): Promise<any> => {
        const res = await universalServices.getData<{
          deleted_id: number;
        }>("addresses", action, data);

        if (res.success && res.data?.deleted_id) {
          addressesStore.removeAddress(res.data.deleted_id);
        }

        return res;
      };
    }

    //eslint-disable-next-line
    this.setData(store as any, fn);
  }

  async deleteAddress(id: number): Promise<void> {
    //eslint-disable-next-line
    const fn = async (data: { id: number }): Promise<any> => {
      const res = await universalServices.getData<{
        deleted_id: number;
      }>("addresses", "delete-address", data);

      if (res.success && res.data?.deleted_id) {
        addressesStore.removeAddress(res.data.deleted_id);
      }

      return res;
    };

    this.setData({ id }, fn);
  }
}

export const addressUtils = new AddressUtils();
