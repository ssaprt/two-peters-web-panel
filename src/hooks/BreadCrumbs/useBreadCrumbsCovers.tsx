import { breadCrumbsStorageCovers } from "@/stores/BreadCrumbsStorage";

export const useBreadCrumbsCovers = () => {
  const breadCrumbs = breadCrumbsStorageCovers;
  return breadCrumbs;
};
