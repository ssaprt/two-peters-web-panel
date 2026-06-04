import { breadCrumbsNotes } from "@/stores/BreadCrumbsStorage";

export const useBreadCrumbsNotes = () => {
  const breadCrumbs = breadCrumbsNotes;
  return breadCrumbs;
};
