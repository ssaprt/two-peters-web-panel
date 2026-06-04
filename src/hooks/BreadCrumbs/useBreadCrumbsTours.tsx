import { breadCrumbsTours } from "@/stores/BreadCrumbsStorage";
import { toursSearcherStore } from "@/stores/SearcherStore";
import { Tour, toursStore } from "@/stores/ToursStore";
import { useEffect } from "react";

export const useBreadCrumbsTours = () => {
  const breadCrumbs = breadCrumbsTours;
  const { filterList } = toursSearcherStore;

  useEffect(() => {
    breadCrumbs.setItems<Tour>(filterList);
    //eslint-disable-next-line
    breadCrumbs.setItemsPerPage = 4;
  }, [filterList, breadCrumbs.setItems, toursStore.tours.length]);

  return breadCrumbs;
};
