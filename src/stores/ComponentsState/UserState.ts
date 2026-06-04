import { makeAutoObservable, runInAction } from "mobx";
import { FullOverlayModalsControl } from "../FullOverlayModalsControl";
import { User } from "@/types/User.interface";

export class UserState {
  selectedUser: User | null = null;
  modalType: "delete" | "role" | "fio" | "password" | "info" | "create" | null = null;
  newRole: number = 0;
  newPassword: string = "";
  newFio: string = "";
  modal: FullOverlayModalsControl = new FullOverlayModalsControl();

  constructor() {
    makeAutoObservable(this);
  }

  openModal = (type: "delete" | "role" | "fio" | "password" | "info" | "create", user?: User) => {
    runInAction(() => {
      this.modalType = type;
      this.selectedUser = user || null;
      this.newRole = user?.role || 0;
      this.newFio = user?.fio || "";
      this.newPassword = "";
      this.modal.isOpen();
    });
  };

  closeModal = () => {
    runInAction(() => {
      this.modalType = null;
      this.selectedUser = null;
      this.newRole = 0;
      this.newFio = "";
      this.newPassword = "";
      this.modal.isHide();
    });
  };

  setNewRole = (role: number) => runInAction(() => (this.newRole = role));
  setNewFio = (fio: string) => runInAction(() => (this.newFio = fio));
  setNewPassword = (password: string) => runInAction(() => (this.newPassword = password));
}

export const userState = new UserState();
