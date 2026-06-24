import { useEffect } from "react";

import { Review } from "@/types/Reviews";
import { useBreadCrumbsReviews } from "../BreadCrumbs/useBreadcrumbsReviews";

export const useReviewsContent = (list: Review[]) => {
  // инициализация хлебных крошек
  const breadCrumbs = useBreadCrumbsReviews();

  useEffect(() => {
    breadCrumbs.setItems<Review>(list);
    //eslint-disable-next-line
    breadCrumbs.setItemsPerPage = 80;
  }, [breadCrumbs.setItems, list.length]);

  return breadCrumbs;
};
