import { categoriesContentState } from "@/stores/ComponentsState/CategoriesContentState";
import { useOperationModal } from "./useOperationModal";
import { CategoriesUtils, categoriesUtils } from "@/stores/CategoriesStore";

export const useOperationModalCategories = () => {
  return useOperationModal<CategoriesUtils>(categoriesUtils, categoriesContentState.modal);
};
