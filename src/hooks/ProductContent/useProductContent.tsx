import { ProductProps } from "@/stores/EditAndAddProductStore";
import { productsStore } from "@/stores/ProductsStore";
import { productsSearcherStore } from "@/stores/SearcherStore";
import { useEffect } from "react";
import { useBreadCrumbsProducts } from "../BreadCrumbs/useBreadCrumbsProducts";

export const useProductContent = () => {
  const breadCrumbs = useBreadCrumbsProducts();

  const { filterList } = productsSearcherStore;
  useEffect(() => {
    breadCrumbs.setItems<ProductProps>(filterList);
  }, [filterList, breadCrumbs.setItems, productsStore.productsList.length]);

  return {
    breadCrumbs,
  };
};
