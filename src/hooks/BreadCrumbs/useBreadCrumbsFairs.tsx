import { breadCrumbsStorageFairs } from "@/stores/BreadCrumbsStorage";

export const useBreadCrumbsFairs = () => {
  const breadCrumbs = breadCrumbsStorageFairs;
  return breadCrumbs;
};
