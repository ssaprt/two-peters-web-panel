import { useOperationModal } from "./useOperationModal";
import { WaitingUtils } from "@/stores/WaitingUtils";
import { FullOverlayModalsControl } from "@/stores/FullOverlayModalsControl";
import { toursUtils } from "@/stores/ToursStore";

export const useOperationModalForToursContent = (modal: FullOverlayModalsControl) => {
  return useOperationModal<WaitingUtils>(toursUtils, modal);
};
