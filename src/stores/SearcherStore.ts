import { search } from "@/utils/search";
import { makeAutoObservable } from "mobx";
import { productsStore } from "./ProductsStore";
import { fairsStore } from "./FairsStore";
import { categoriesStore } from "./CategoriesStore";
import { addressesStore } from "./AddressesStore";
import { toursStore } from "./ToursStore";
import { notesStore } from "./NotesStore";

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

export const productsSearcherStore = new SearcherStore(() => productsStore.productsList);

export const fairsSearcherStore = new SearcherStore(() => fairsStore.fairs);

export const categoriesSearcherStore = new SearcherStore(() => categoriesStore.categoriesList);

export const addressesSearcherStore = new SearcherStore(() => addressesStore.addresses);

export const toursSearcherStore = new SearcherStore(() => toursStore.tours);

export const notesSearcherStore = new SearcherStore(() => notesStore.notes);
