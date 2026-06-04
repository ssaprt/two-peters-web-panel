import { useOperationModal } from "./useOperationModal";
import { WaitingUtils } from "@/stores/WaitingUtils";
import { FullOverlayModalsControl } from "@/stores/FullOverlayModalsControl";
import { tourGeneralPageUtils } from "@/stores/TourGeneralPage";

export const useOperationModalForTourGeneralPage = (modal: FullOverlayModalsControl) => {
  return useOperationModal<WaitingUtils>(tourGeneralPageUtils, modal);
};
