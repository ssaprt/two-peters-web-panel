import { observer } from "mobx-react-lite";

import { PagesBox } from "@/components/overlays/OverlayPages/PagesBox";
import { PagesHeader } from "@/components/overlays/OverlayPages/PagesHeader";
import { PagesBody } from "@/components/overlays/OverlayPages/PagesBody";
import { fairsSearcherStore } from "@/stores/SearcherStore";
import { Fair, fairsStore } from "@/stores/FairsStore";
import { BreadCrumbs } from "@/components/breadcrumbs/BreadCrumbs";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { formFairStore } from "@/stores/FormFair";
import { useListFairsActions } from "@/hooks/Fairs/useListFairsActions";
import { Popup } from "./Popup";
import { List } from "./List";
import { useEffect, useState } from "react";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { fairsContentState } from "@/stores/ComponentsState/FairsContentState";

export const ListFairs = observer(() => {
  const breadCrumbs = useListFairsActions();
  const [hideLoader, setHideLoader] = useState(false);

  useEffect(() => {
    fairsStore.instanceLoadable.initReaction();
    return () => {
      fairsStore.instanceLoadable.destroy();
    };
  }, []);

  console.log("render ListFairs");

  return (
    <PagesBox>
      {fairsStore.instanceLoadable.getLoadStore && (
        <>
          <PagesHeader
            searcherStore={fairsSearcherStore}
            sort={{
              whoSort: [
                { name: "NAME", name_field: "title_article" },
                { name: "DATE_START", name_field: "date_start" },
                { name: "DATE_END", name_field: "date_end" },
                { name: "ID", name_field: "id" },
              ],
              arraySort: fairsSearcherStore.filterList,
              returnSort: (sorted, sortFn) => {
                breadCrumbs.sortFn = sortFn;
                breadCrumbs.setItems<Fair>(sorted as Fair[]);
              },
            }}
          >
            <div>
              <TematicalColorButton
                disabled={!fairsContentState.PERMISSIONS_FAIRS.add}
                icon={<PlusIcon />}
                onClick={() => {
                  formFairStore.clear();
                  formFairStore.setAnyField({ action_fair: true });
                  fairsContentState.setAction("add");
                  fairsContentState.helper();
                  formFairStore.setAnyField({ new_fair: true });
                }}
              >
                Добавить событие
              </TematicalColorButton>
            </div>
          </PagesHeader>
          <PagesBody>
            <>
              <BreadCrumbs breadCrumbs={breadCrumbs} />
              <List />
              <BreadCrumbs breadCrumbs={breadCrumbs} />
            </>
          </PagesBody>
          <Popup />
        </>
      )}
      {!hideLoader && (
        <DefaultLoader
          elementIsReady={fairsStore.instanceLoadable.getLoadStore}
          callBackEndAnimation={() => setHideLoader(true)}
        />
      )}
    </PagesBox>
  );
});
