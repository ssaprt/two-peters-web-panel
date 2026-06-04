import { makeAutoObservable, reaction, runInAction } from "mobx";

export class FormActionsCategoryStore {
  id: number = 0;
  active: 0 | 1 = 1;
  name: string = "";
  cover: string = "";
  cover_file: File | null = null;
  substrate: string = "";
  substrate_file: File | null = null;
  new_category: boolean = false;

  constructor() {
    makeAutoObservable(this);

    reaction(
      () => this.id,
      (isThis) => {
        console.log(isThis);
      },
    );
  }

  setAnyFields(
    field:
      | "id"
      | "active"
      | "name"
      | "cover"
      | "substrate"
      | "cover_file"
      | "substrate_file"
      | "new_category",
    //eslint-disable-next-line
    value: any,
  ) {
    runInAction(() => {
      switch (field) {
        case "id":
          this.id = Number(value);
          break;
        case "active":
          this.active = value;
          break;
        case "name":
          this.name = value;
          break;
        case "cover":
          this.cover = value;
          break;
        case "substrate":
          this.substrate = value;
          break;
        case "cover_file":
          this.cover_file = value;
          break;
        case "substrate_file":
          this.substrate_file = value;
          break;
        case "new_category":
          this.new_category = value;
          break;
        default:
          break;
      }
    });
  }

  clear() {
    runInAction(() => {
      this.id = 0;
      this.active = 1;
      this.name = "";
      this.cover = "";
      this.cover_file = null;
      this.substrate = "";
      this.substrate_file = null;
      this.new_category = false;
    });
  }
}

export const formActionsCategoryStore = new FormActionsCategoryStore();
