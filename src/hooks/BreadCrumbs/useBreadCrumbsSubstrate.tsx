import { breadCrumbsStorageSubStrate } from "@/stores/BreadCrumbsStorage";

export const useBreadCrumbsSubStrate = () => {
  const breadCrumbs = breadCrumbsStorageSubStrate;
  return breadCrumbs;
};
