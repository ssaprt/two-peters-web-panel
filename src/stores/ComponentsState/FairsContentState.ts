import { UsersPermissions } from "@/types/Permissions.interface";
import { normalizePhone } from "@/utils/phoneNormalize";
import { makeAutoObservable, runInAction } from "mobx";
import { formFairStore } from "../FormFair";
import { FullOverlayModalsControl } from "../FullOverlayModalsControl";
import { permissionsStore } from "../PermissionsStore";

class FairsContentState {
  //general states
  ACTION: "edit" | "delete" | "add" | undefined;
  //preview states
  INFO = "preview";
  ERROR_MESSAGE: string | null = null;
  //permissions
  PERMISSIONS_FAIRS: UsersPermissions = permissionsStore.getPermissions("fairs");
  //modal
  modal: FullOverlayModalsControl = new FullOverlayModalsControl();
  modalPreview: FullOverlayModalsControl = new FullOverlayModalsControl();
  //eslint-disable-next-line
  addNotification: any;

  constructor() {
    makeAutoObservable(this);
  }

  // general actions
  setAction = (action: "edit" | "delete" | "add" | undefined) => {
    runInAction(() => (this.ACTION = action));
  };
  helper = () => {
    formFairStore.setActionFair(true);
    this.modal.isOpen();
  };

  //preview actions
  setInfo = () => {
    runInAction(() => (this.INFO = "preview"));
  };

  get isValidPhones() {
    const phones = formFairStore.tags.filter((t) => t.name === "tel");

    if (phones.length === 0) return true;

    return phones.every((t) => normalizePhone(t.href) !== null);
  }

  validate = () => {
    const { date_start, date_end, address } = formFairStore;
    const errors: {
      message: string;
    }[] = [];

    // 1. Проверка наличия
    if (!date_start || !date_end) {
      errors.push({
        message: "Дата начала и дата окончания не могут быть пустыми",
      });
    }

    const start = new Date(date_start).getTime();
    const end = new Date(date_end).getTime();

    if (start > end) {
      errors.push({
        message: "Дата начала не может быть больше даты окончания",
      });
    }

    if (formFairStore.title_article.length < 3) {
      errors.push({
        message: "Заголовок не может быть меньше 3 символов",
      });
    }

    if (!this.isValidPhones) {
      errors.push({
        message: "Некорректный номер телефона. Номер телефона может быть указан в формате из 11 цифр",
      });
    }

    if (address.length < 9) {
      errors.push({
        message: "Адрес не может быть короче 9 символов. Адрес проведения обязателен",
      });
    }

    return errors;
  };
}

export const fairsContentState = new FairsContentState();
