import { universalServices } from "@/services/UniversalServices";
import { makeAutoObservable, runInAction } from "mobx";
import { WaitingUtils } from "./WaitingUtils";
import { FormActionsCategoryStore, formActionsCategoryStore } from "./FormActionsCategoryStore";
import { LoadableMixIn } from "./LoadableMixIn";
import { addNotification } from "@/utils/addNotification";

interface CategoryInterface {
  id: number;
  active: 0 | 1;
  name: string;
  cover: string;
  substrate: string;
  new_category?: boolean;
  cashe?: number;
}

export class Category {
  // id: number;
  id: number = 0;
  // активна ли категория
  active: 0 | 1 = 1;
  // название категории
  name: string = "";
  //img
  cover: string = "";
  // pallet category
  substrate: string = "";
  new_category: boolean = false;
  cashe: number = 0;

  constructor(data?: CategoryInterface) {
    if (data) {
      runInAction(() => {
        this.id = data.id;
        this.active = data.active;
        this.name = data.name;
        this.cover = data.cover;
        this.substrate = data.substrate;
        this.new_category = data.new_category || false;
        this.cashe = 0;
      });
    }
    makeAutoObservable(this);
  }
}

export class CategoriesStore {
  static path = "uploads/categories/";
  static defaultCover = "uploads/categories/default_cover/";
  static defaultSubstrate = "uploads/categories/default_substrate/";
  private _categories: Category[] = [];
  instanceLoadable = new LoadableMixIn(this);

  constructor() {
    makeAutoObservable(this);
  }

  get dataCount() {
    return this._categories.length;
  }

  addCategory(category: Category) {
    this._categories.push(category);
  }

  categories = (): Category[] => {
    return this._categories;
  };

  get categoriesMap(): Record<number, string> {
    return Object.fromEntries(this._categories.map((cat) => [cat.id, cat.name]));
  }

  get categoriesList() {
    return this._categories.slice().reverse();
  }

  // Инициализация продуктов из массива или одиночного объекта
  private _initCategories(categories: CategoryInterface | CategoryInterface[]): void {
    if (!categories) {
      return;
    }

    runInAction(() => {
      if (Array.isArray(categories)) {
        this._categories = categories.map((category) => new Category(category));
      } else {
        this._categories = [new Category(categories)];
      }
    });
  }

  getCategoryFromId(id: number): Category | undefined {
    return this._categories.find((category) => category.id === id);
  }

  async setData(): Promise<void> {
    try {
      const result = await universalServices.getData<{ categories: Category[] }>(
        "categories",
        "get-categories",
      );

      if (result.success && result.data) {
        if (result.data.categories) {
          this._initCategories(result.data.categories);
        }
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  }

  // Добавляем метод для обновления одной категории в списке
  updateCategoryInList(updatedCategory: CategoryInterface) {
    runInAction(() => {
      const index = this._categories.findIndex((c) => c.id === updatedCategory.id);
      if (index !== -1) {
        // Просто заменяем старую категорию новой с увеличенным кэшем
        const newCategory = new Category(updatedCategory);
        newCategory.cashe = Date.now(); // Увеличиваем кэш ТОЛЬКО для этой категории
        this._categories[index] = newCategory;
      } else {
        // Добавляем новую
        const newCategory = new Category(updatedCategory);
        newCategory.cashe = Date.now();
        this._categories.push(newCategory);
      }
      // Обновляем ссылку
      this._categories = [...this._categories];
    });
  }

  // Добавляем метод для удаления категории из списка
  removeCategoryFromList(id: number) {
    runInAction(() => {
      this._categories = this._categories.filter((c) => c.id !== id);
    });
  }

  switchVisibility = async (id: number, value: boolean): Promise<void> => {
    try {
      const result = await universalServices.getData<{ active: 0 | 1 }>("categories", "switch-visibility", {
        id: id,
        active: value ? 1 : 0,
      });

      if (result.success && result.data) {
        runInAction(() => {
          const category = this.getCategoryFromId(id);
          if (category) {
            category.active = result.data?.active == 1 ? 1 : 0;
          }
        });
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  };
}

export const categoriesStore = new CategoriesStore();

export class CategoriesUtils extends WaitingUtils {
  constructor() {
    super();
  }

  workWithCategory = async (action: "add" | "edit" | "delete"): Promise<void> => {
    let fn;

    if (action === "delete") {
      fn = async () => {
        const result = await universalServices.getData("categories", "delete", {
          id: formActionsCategoryStore.id,
        });

        if (result.success) {
          categoriesStore.removeCategoryFromList(formActionsCategoryStore.id);
        }

        return result;
      };
    } else {
      fn = async () => {
        const formData = new FormData();

        if (formActionsCategoryStore.cover_file) {
          formData.append("cover_file", formActionsCategoryStore.cover_file);
        }

        if (formActionsCategoryStore.substrate_file) {
          formData.append("substrate_file", formActionsCategoryStore.substrate_file);
        }

        formData.append("cover", formActionsCategoryStore.cover);
        formData.append("substrate", formActionsCategoryStore.substrate);
        formData.append("name", formActionsCategoryStore.name);
        formData.append("active", formActionsCategoryStore.active ? "1" : "0");
        formData.append("id", String(formActionsCategoryStore.id));
        formData.append("new_category", formActionsCategoryStore.new_category ? "1" : "0");

        const result = await universalServices.getData<{ category: CategoryInterface }>(
          "categories",
          action,
          formData,
        );

        if (result.success && result.data?.category) {
          categoriesStore.updateCategoryInList(result.data.category);
        }

        return result;
      };
    }
    //eslint-disable-next-line
    this.setData<FormActionsCategoryStore, (data: FormActionsCategoryStore) => Promise<any>>(
      formActionsCategoryStore,
      fn,
    );
  };
}

export const categoriesUtils = new CategoriesUtils();
