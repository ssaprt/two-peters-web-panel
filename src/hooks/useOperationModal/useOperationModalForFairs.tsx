import { fairsUtils } from "@/stores/FairsStore";
import { useOperationModal } from "./useOperationModal";
import { WaitingUtils } from "@/stores/WaitingUtils";
import { FullOverlayModalsControl } from "@/stores/FullOverlayModalsControl";

export const useOperationModalForFairs = (modal: FullOverlayModalsControl) => {
  return useOperationModal<WaitingUtils>(fairsUtils, modal);
};
