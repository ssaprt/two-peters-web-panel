import { useOperationModal } from "./useOperationModal";
import { WaitingUtils } from "@/stores/WaitingUtils";
import { FullOverlayModalsControl } from "@/stores/FullOverlayModalsControl";
import { addressUtils } from "@/stores/AddressesStore";

export const useOperationModalForAddressesContent = (modal: FullOverlayModalsControl) => {
  return useOperationModal<WaitingUtils>(addressUtils, modal);
};
