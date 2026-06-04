import { Fair, fairsStore } from "@/stores/FairsStore";
import { fairsSearcherStore } from "@/stores/SearcherStore";
import { useEffect } from "react";
import { useBreadCrumbsFairs } from "../BreadCrumbs/useBreadCrumbsFairs";

export const useListFairsActions = () => {
  // инициализация хлебных крошек
  const breadCrumbs = useBreadCrumbsFairs();
  const { filterList } = fairsSearcherStore;

  useEffect(() => {
    breadCrumbs.setItems<Fair>(filterList);
    //eslint-disable-next-line
    breadCrumbs.setItemsPerPage = 10;
  }, [filterList, breadCrumbs.setItems, fairsStore.fairs.length]);

  return breadCrumbs;
};
