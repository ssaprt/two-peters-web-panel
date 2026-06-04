import { productsUtils } from "@/stores/ProductsStore";
import { useOperationModal } from "./useOperationModal";
import { WaitingUtils } from "@/stores/WaitingUtils";
import { productContentState } from "@/stores/ComponentsState/ProductContentState";

export const useOperationModalForProducts = () => {
  return useOperationModal<WaitingUtils>(productsUtils, productContentState.modal);
};
