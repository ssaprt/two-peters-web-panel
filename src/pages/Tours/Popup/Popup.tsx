import { observer } from "mobx-react-lite";
//import styles from "./Popup.module.css";
import { useOperationModalForToursContent } from "@/hooks/useOperationModal/useOperationModalForToursContent";
import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { OverlayForNodeContent } from "@/components/modals/OverlayForNodeContent/OverlayForNodeContent";
import { FormTour } from "./FormTour";
import { DeleteForm } from "./DeleteForm";

export const Popup = observer(() => {
  const { modalData, utilsData } = useOperationModalForToursContent(tourContentState.modal);

  const styles =
    tourContentState.MINIMALIZE || tourContentState.ACTION === "delete"
      ? { width: "fit-content", height: "fit-content" }
      : { width: "92vw", height: "92vh" };

  return (
    modalData.openModal && (
      <OverlayForNodeContent style={styles} modalData={modalData} utilsData={utilsData}>
        {(tourContentState.ACTION === "add" || tourContentState.ACTION === "edit") && <FormTour />}
        {tourContentState.ACTION === "delete" && <DeleteForm />}
      </OverlayForNodeContent>
    )
  );
});
