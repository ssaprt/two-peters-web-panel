import { search } from "@/utils/search";
import { makeAutoObservable } from "mobx";
import { addressesStore } from "./AddressesStore";
import { categoriesStore } from "./CategoriesStore";
import { fairsStore } from "./FairsStore";
import { notesStore } from "./NotesStore";
import { productsStore } from "./ProductsStore";
import { toursStore } from "./ToursStore";

export class SearcherStore<T> {
  searchValue: string = "";
  getSource: () => T[];

  constructor(getSource: () => T[]) {
    makeAutoObservable(this);
    this.getSource = getSource;
  }

  setSearchValue = (value: string) => {
    this.searchValue = value;
  };

  get filterList(): T[] {
    return search(this.getSource(), this.searchValue);
  }
}

export const productsSearcherStore = new SearcherStore(() => productsStore.productsWithReviews);

export const fairsSearcherStore = new SearcherStore(() => fairsStore.fairsWithReviews);

export const categoriesSearcherStore = new SearcherStore(() => categoriesStore.categoriesList);

export const addressesSearcherStore = new SearcherStore(() => addressesStore.addressesWithReviews);

export const toursSearcherStore = new SearcherStore(() => toursStore.toursWithReviews);

export const notesSearcherStore = new SearcherStore(() => notesStore.notes);
