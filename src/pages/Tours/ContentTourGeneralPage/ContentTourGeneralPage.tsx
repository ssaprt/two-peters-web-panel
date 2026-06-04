import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { PagesBody } from "@/components/overlays/OverlayPages/PagesBody";
import { PagesBox } from "@/components/overlays/OverlayPages/PagesBox";
import { PagesHeader } from "@/components/overlays/OverlayPages/PagesHeader";
import { tourGeneralPage } from "@/stores/TourGeneralPage";
import { observer } from "mobx-react-lite";
import EditIcon from "@/assets/icons/common/edit.svg?react";
import { BodyContent } from "./BodyContent";
import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { PopupTourGeneral } from "./PopupTourGeneral/PopupTourGeneral";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { useEffect, useState } from "react";

export const ContentTourGeneralPage = observer(() => {
  const [hideLoader, setHideLoader] = useState(false);

  useEffect(() => {
    tourGeneralPage.instanceLoadable.initReaction();
    return () => {
      tourGeneralPage.instanceLoadable.destroy();
    };
  }, []);

  return (
    <PagesBox>
      {tourGeneralPage.instanceLoadable.getLoadStore && (
        <>
          <PagesHeader>
            <TematicalColorButton
              disabled={!tourContentState.PERMISSIONS.edit}
              onClick={() => tourGeneralPage.modal.isOpen()}
              icon={<EditIcon />}
            >
              Редактировать
            </TematicalColorButton>
          </PagesHeader>
          <PagesBody>
            <BodyContent />

            <PopupTourGeneral />
          </PagesBody>
        </>
      )}

      {!hideLoader && (
        <DefaultLoader
          elementIsReady={tourGeneralPage.instanceLoadable.getLoadStore}
          callBackEndAnimation={() => setHideLoader(true)}
        />
      )}
    </PagesBox>
  );
});
