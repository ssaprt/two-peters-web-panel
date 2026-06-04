import { tourGeneralPage } from "@/stores/TourGeneralPage";
import { OverlayForNodeContent } from "@/components/modals/OverlayForNodeContent/OverlayForNodeContent";
import { observer } from "mobx-react-lite";
import { PopupContent } from "./PopupContent";
import { useOperationModalForTourGeneralPage } from "@/hooks/useOperationModal/useOperationModalForTourGeneralPage";

export const PopupTourGeneral = observer(() => {
  const { modalData, utilsData } = useOperationModalForTourGeneralPage(tourGeneralPage.modal);
  const style = tourGeneralPage.MINIMALIZE
    ? { width: "300px", height: "300px" }
    : { width: "900px", height: "90vh" };
  const props = {
    style: style,
    modalData: modalData,
    utilsData: utilsData,
  };

  return (
    modalData.openModal && (
      <OverlayForNodeContent {...props}>
        <PopupContent />
      </OverlayForNodeContent>
    )
  );
});
