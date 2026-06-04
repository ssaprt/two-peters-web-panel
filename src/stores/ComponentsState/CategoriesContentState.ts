import { makeAutoObservable, reaction, runInAction } from "mobx";
import { Category, categoriesUtils } from "../CategoriesStore";
import { FullOverlayModalsControl } from "../FullOverlayModalsControl";
import { formActionsCategoryStore } from "../FormActionsCategoryStore";

class CategoriesContentState {
  ACTION_CATEGORY: "add" | "edit" | "info" | "delete" | "" = "";
  CURRENT_EDIT_CATEGORY: Category | null = null;
  modal: FullOverlayModalsControl = new FullOverlayModalsControl();

  constructor() {
    makeAutoObservable(this);

    reaction(
      () => ({ b: this.CURRENT_EDIT_CATEGORY, a: this.ACTION_CATEGORY }),
      ({ a, b }) => {
        if (a === "edit" && b) {
          this.modal.isOpen();
        }
        if (a === "delete" && b) {
          this.modal.isOpen();
        }
        if (a === "info" && !b) {
          this.modal.isOpen();
        }
      }
    );
  }

  handleAction = (action: "edit" | "delete" | "add" | "switchVisible" | "switchBuy" | "info") => {
    switch (action) {
      case "edit":
        this.setActionCategory("edit");
        formActionsCategoryStore.setAnyFields("new_category", false);
        break;
      case "add":
        formActionsCategoryStore.setAnyFields("new_category", true);
        this.setCurrentEditCategory(
          new Category({
            id: Date.now(),
            name: "Новая категория",
            active: 1,
            new_category: true,
            cover: "",
            substrate: "",
          })
        );
        this.setActionCategory("add");
        this.modal.isOpen();
        break;
      case "info":
        this.setActionCategory("info");
        this.setCurrentEditCategory(null);
        break;
      case "delete":
        categoriesUtils.workWithCategory("delete");
        break;
      case "switchVisible":
        break;
    }
  };

  setCurrentEditCategory = (category: Category | null) => {
    runInAction(() => {
      this.CURRENT_EDIT_CATEGORY = category;
    });
  };

  setActionCategory = (action: "add" | "edit" | "info" | "delete" | "") => {
    runInAction(() => {
      this.ACTION_CATEGORY = action;
    });
  };

  handleDeleteCategory = (category: Category) => {
    this.setCurrentEditCategory(category);
    formActionsCategoryStore.setAnyFields("id", category.id);
    this.setActionCategory("delete");
  };

  handleEditCategory = (category: Category) => {
    this.setCurrentEditCategory(category);
    this.setActionCategory("edit");
  };

  handleCancel = () => {
    formActionsCategoryStore.clear();
    this.modal.isHide();
    this.setCurrentEditCategory(null);
    this.setActionCategory("");
  };
}

export const categoriesContentState = new CategoriesContentState();
