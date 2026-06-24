import { universalServices } from "@/services/UniversalServices";
import { ProductInterface } from "@/types/Product.interface";
import { Review } from "@/types/Reviews";
import { addNotification } from "@/utils/addNotification";
import { makeAutoObservable, runInAction } from "mobx";
import { Award, awardsStore } from "./AwardsStore";
import { EditAndAddProductStore, editAndAddProductStore } from "./EditAndAddProductStore";
import { LoadableMixIn } from "./LoadableMixIn";
import { WaitingUtils } from "./WaitingUtils";

export class Product {
  //id
  id: number = 0;
  //id родительской категории
  parent_category: number = 1;
  //видимость
  active: 0 | 1 = 1;
  //ссылка на картинку
  img: string = "";
  //название
  name_wine: string = "";
  //описание
  description: string = "";
  //типы вина / цвета вина
  type: string = "";
  //сорт вина
  sort: string = "";
  //год урожая
  origin: number = 2000;
  //содержание спирта
  spirt: string = "";
  //выдержка
  seading: string = "";
  //объем
  mass: number = 0;
  sertificat: string = "";
  price: number = 0;
  //возможность заказа
  buy: 0 | 1 = 0;
  reviews?: Review[];
  //награды
  awards: Award[] = [];
  cashe?: number = Date.now();

  constructor(data?: ProductInterface) {
    if (data) {
      runInAction(() => {
        this.id = data.id;
        this.parent_category = data.parent_category;
        this.active = data.active;
        this.img = data.img;
        this.name_wine = data.name_wine;
        this.description = data.description;
        this.type = data.type;
        this.sort = data.sort;
        this.origin = data.origin;
        this.spirt = data.spirt;
        this.seading = data.seading;
        this.mass = data.mass;
        this.sertificat = data.sertificat;
        this.price = data.price;
        this.buy = data.buy;
      });
    }
    makeAutoObservable(this);
  }

  setSwitch = async (typeSwitch: "active" | "buy"): Promise<void> => {
    const field = typeSwitch === "active" ? "active" : "buy";
    const valueField = this[field];

    try {
      const result = await universalServices.getData<{
        buy?: 0 | 1;
        active?: 0 | 1;
      }>("products", `set-${field}`, { id: this.id, [field]: valueField }, "post");

      if (result.success && result.data) {
        runInAction(() => {
          this[field] = result.data![field] as 0 | 1;
        });
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  };

  setAwards(awards: Award[]) {
    runInAction(() => {
      this.awards = awards;
    });
  }
}

export class ProductsStore {
  private _products: Product[] = [];
  private _limitedListProducts: Product[] = [];
  static path: string = "uploads/products/";
  static defaultImage = "uploads/products/default/product.png";
  instanceLoadable = new LoadableMixIn(this);
  reviews: Review[] = [];

  constructor() {
    makeAutoObservable(this);
  }

  get dataCount() {
    return this._products.length;
  }

  setReviews(reviews: Review[]) {
    runInAction(() => {
      this.reviews = reviews;
    });
  }

  get productsWithReviews() {
    // Группируем отзывы по ID адреса
    const reviewsByProducts = this.reviews.reduce(
      (acc, review) => {
        if (!acc[review.entity_id]) {
          acc[review.entity_id] = [];
        }
        acc[review.entity_id].push(review);
        return acc;
      },
      {} as Record<number, Review[]>,
    );

    return this._products.map((product) => ({
      ...product,
      reviews: reviewsByProducts[product.id] ?? [],
    }));
  }

  // Инициализация продуктов из массива или одиночного объекта
  private _initProducts(products: ProductInterface | ProductInterface[]): void {
    if (!products) {
      return;
    }

    runInAction(() => {
      const list = Array.isArray(products) ? products : [products];
      this._products.splice(0, this._products.length, ...list.map((p) => new Product(p)));
    });

    awardsStore.getAwards({
      field: "wine_id",
      ids: this._products.map((product) => product.id),
    });
  }

  removeProduct(id: number | null) {
    runInAction(() => {
      this._products = this._products.filter((product) => product.id !== id);
    });
  }

  setAwards(awards: Award[], productId?: number) {
    runInAction(() => {
      if (productId) {
        const product = this._products.find((p) => p.id === productId);
        if (product) {
          product.awards = awards;
        }
        return;
      }

      // bulk режим (get-products)
      this._products.forEach((product) => {
        product.awards = awards.filter((award) => award.wine_id === product.id);
      });
    });
  }

  // Очистка списка
  clearProducts() {
    runInAction(() => {
      this._products = [];
    });
  }

  get productsList() {
    return this._products.slice().reverse();
  }

  get limitedListProducts() {
    return this._limitedListProducts.slice().reverse();
  }

  async setData(): Promise<void> {
    try {
      const result = await universalServices.getData<{
        products: ProductInterface[];
      }>("products", "get-products");

      if (result.success && result.data) {
        if (result.data.products) {
          this._initProducts(result.data.products);
        }
      } else {
        addNotification({
          message: result.message || "Неизвестная ошибка при получении продуктов",
          type: "error",
        });
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Unknown error";
      addNotification({ message: message, type: "error" });
    }
  }

  updateProduct(data: ProductInterface, imgfile: boolean, action: "add" | "edit" | "delete"): void {
    const product = this._products.find((product) => product.id === data.id);

    if (action === "add" || action === "edit") {
      if (product) {
        runInAction(() => {
          product.name_wine = data.name_wine;
          product.description = data.description;
          product.parent_category = data.parent_category;
          product.type = data.type;
          product.sort = data.sort;
          product.img = data.img;
          if (imgfile) product.cashe = Date.now();
          product.active = data.active;
          product.origin = data.origin;
          product.spirt = data.spirt;
          product.seading = data.seading;
          product.mass = data.mass;
          product.sertificat = data.sertificat;
          product.price = data.price;
          product.buy = data.buy;
        });
      } else {
        runInAction(() => {
          this._products.push(new Product(data));
        });
      }
    } else if (action === "delete") {
      if (product) {
        this.removeProduct(product.id);
      }
    }
  }
}

export const productsStore = new ProductsStore();

export interface ProductSaveResponse {
  product?: ProductInterface;
  awards?: Award[];
}

class ProductsUtils extends WaitingUtils {
  constructor() {
    super();
  }

  async setProduct(
    store: EditAndAddProductStore | { id: number },
    action: "add-product" | "edit-product" | "delete-product",
  ): Promise<void> {
    editAndAddProductStore.setAction(true);
    //eslint-disable-next-line
    let addProductFn: any;
    const actionStore = action === "add-product" ? "add" : action === "edit-product" ? "edit" : "delete";

    if (store instanceof EditAndAddProductStore) {
      //eslint-disable-next-line
      addProductFn = async (data: EditAndAddProductStore): Promise<any> => {
        const formData = data.toFormData(); // Используем метод класса

        const res = await universalServices.getData<ProductSaveResponse>("products", action, formData);

        if (res.success && res.data) {
          if (res.data.product) {
            productsStore.updateProduct(res.data.product, true, actionStore);
          }

          if (res.data.awards) {
            productsStore.setAwards(res.data.awards, res.data.product?.id);
          }
        }

        return res;
      };
    } else {
      //eslint-disable-next-line
      addProductFn = async (data: { id: number }): Promise<any> => {
        const res = await universalServices.getData<{ deleted_id: number }>("products", action, data);
        if (res.success && res.data) {
          if (res.data.deleted_id) {
            productsStore.removeProduct(res.data.deleted_id);
            editAndAddProductStore.setAction(false);
          }
        }

        return res;
      };
    }
    //eslint-disable-next-line
    this.setData<EditAndAddProductStore | { id: number }, (data: EditAndAddProductStore) => Promise<any>>(
      store,
      addProductFn,
    );
  }
}

export const productsUtils = new ProductsUtils();
