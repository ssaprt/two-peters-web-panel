import { useEffect } from "react";
import { useBreadCrumbsProducts } from "../BreadCrumbs/useBreadCrumbsProducts";
import { Product, productsStore } from "@/stores/ProductsStore";
import { productsSearcherStore } from "@/stores/SearcherStore";

export const useProductContent = () => {
  const breadCrumbs = useBreadCrumbsProducts();

  const { filterList: fl } = productsSearcherStore;
  useEffect(() => {
    breadCrumbs.setItems<Product>(fl);
  }, [fl, breadCrumbs.setItems, productsStore.productsList.length]);

  return {
    breadCrumbs,
  };
};
