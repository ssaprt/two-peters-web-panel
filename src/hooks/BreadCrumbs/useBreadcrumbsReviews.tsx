import { breadCrumbsStorageReviews } from "@/stores/BreadCrumbsStorage";

export const useBreadCrumbsReviews = () => {
  const breadCrumbs = breadCrumbsStorageReviews;
  return breadCrumbs;
};
