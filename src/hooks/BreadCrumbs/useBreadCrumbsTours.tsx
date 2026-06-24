import { breadCrumbsTours } from "@/stores/BreadCrumbsStorage";
import { toursSearcherStore } from "@/stores/SearcherStore";
import { toursStore } from "@/stores/ToursStore";
import { TourDTO } from "@/types/ToursTypes";
import { useEffect } from "react";

export const useBreadCrumbsTours = () => {
  const breadCrumbs = breadCrumbsTours;
  const { filterList } = toursSearcherStore;

  useEffect(() => {
    breadCrumbs.setItems<TourDTO>(filterList);

    breadCrumbs.setItemsPerPage = 4;
  }, [filterList, breadCrumbs.setItems, toursStore.tours.length]);

  return breadCrumbs;
};
