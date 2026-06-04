import { breadCrumbsStorage } from "@/stores/BreadCrumbsStorage";

export const useBreadCrumbsProducts = () => {
  const breadCrumbs = breadCrumbsStorage;
  return breadCrumbs;
};
