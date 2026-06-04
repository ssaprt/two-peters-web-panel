import { makeAutoObservable, runInAction } from "mobx";
import { Award } from "./AwardsStore";

export interface AwardProps {
  award: Award;
  file_image_award?: File | null;
  new_award?: boolean;
}

export interface ProductProps {
  id?: number;
  parent_category: number;
  active: 0 | 1;
  name_wine: string;
  description: string;
  type: string;
  sort: string;
  origin: number | null;
  spirt: string;
  seading: string;
  mass: number | null;
  price: number | null;
  buy?: 0 | 1;
  sertificat: string;
  img: string;
  file_product?: File | null;
  file_sertificate?: File | null;
}

export class EditAndAddProductStore {
  productData?: ProductProps;
  awardsList: AwardProps[] = [];
  action: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  setAction = (action: boolean) => runInAction(() => (this.action = action));

  toFormData(): FormData {
    const formData = new FormData();

    // Данные продукта
    if (this.productData) {
      Object.entries(this.productData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          if (key === "file_product" || key === "file_sertificate") {
            if (value instanceof File) {
              formData.append(key, value);
            }
          } else {
            formData.append(`product[${key}]`, String(value));
          }
        }
      });
    }

    // Награды
    this.awardsList.forEach((awardProps, index) => {
      const award = awardProps.award;

      Object.entries(award).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formData.append(`awards[${index}][${key}]`, String(value));
        }
      });

      if (awardProps.new_award) {
        formData.append(`awards[${index}][new_award]`, "true");
      }

      if (awardProps.file_image_award instanceof File) {
        formData.append(`awards[${index}][file_image_award]`, awardProps.file_image_award);
      }
    });

    return formData;
  }

  syncAwards(newAwards: AwardProps[]) {
    runInAction(() => {
      // Создаём Map из НОВЫХ данных для быстрого доступа
      const newAwardsMap = new Map(newAwards.map((award) => [award.award.id, award]));

      // Обновляем существующие награды, сохраняя только специальные поля
      this.awardsList = this.awardsList.map((existingAward) => {
        const newAward = newAwardsMap.get(existingAward.award.id);

        if (newAward) {
          // Если награда есть в новом списке - обновляем её данными из КОМПОНЕНТА
          return {
            ...existingAward,
            award: {
              ...existingAward.award,
              ...newAward.award, // Берём изменения из компонента
            },
            file_image_award: newAward.file_image_award ?? existingAward.file_image_award,
          };
        }

        // Если награды нет в новом списке - она была удалена
        return existingAward;
      });

      // Добавляем новые награды, которых ещё нет в store
      newAwards.forEach((newAward) => {
        const exists = this.awardsList.some((a) => a.award.id === newAward.award.id);
        if (!exists) {
          this.awardsList.push(newAward);
        }
      });
    });
  }

  updateAwardData(data: Partial<Award>, id: number) {
    runInAction(() => {
      this.awardsList = this.awardsList.map((award) => {
        if (award.award.id === id) {
          return {
            ...award,
            award: {
              ...award.award,
              ...data,
            },
          };
        }
        return award;
      });
    });
  }

  updateAwardImage(file: File | null, id: number) {
    runInAction(() => {
      this.awardsList = this.awardsList.map((award) => {
        if (award.award.id === id) {
          return { ...award, file_image_award: file };
        }
        return award;
      });
    });
  }

  deleteAward(id: number) {
    runInAction(() => {
      // Просто фильтруем массив, убирая награду с указанным id
      this.awardsList = this.awardsList.filter((award) => award.award.id !== id);
    });
  }

  setProduct(product: ProductProps) {
    runInAction(() => {
      this.productData = product;
    });
  }

  getAwardById(id: number) {
    return this.awardsList.find((award) => award.award.id === id);
  }

  clear() {
    runInAction(() => {
      this.productData = undefined;
      this.awardsList = [];
      this.action = false;
    });
  }
}

export const editAndAddProductStore = new EditAndAddProductStore();
