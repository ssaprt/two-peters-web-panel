import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { PagesBody } from "@/components/overlays/OverlayPages/PagesBody";
import { PagesBox } from "@/components/overlays/OverlayPages/PagesBox";
import { PagesHeader } from "@/components/overlays/OverlayPages/PagesHeader";
import { Tour, toursStore } from "@/stores/ToursStore";
import { observer } from "mobx-react-lite";
import { TourItem } from "./TourItem";
import styles from "./Content.module.css";
import { BreadCrumbs } from "@/components/breadcrumbs/BreadCrumbs";
import { useBreadCrumbsTours } from "@/hooks/BreadCrumbs/useBreadCrumbsTours";
import { toursSearcherStore } from "@/stores/SearcherStore";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import { Popup } from "../Popup/Popup";
import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { useEffect, useState } from "react";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";

export const Content = observer(() => {
  const breadCrumbs = useBreadCrumbsTours();
  const [hideLoader, setHideLoader] = useState(false);
  const isReady = toursStore.instanceLoadable.getLoadStore;

  useEffect(() => {
    toursStore.instanceLoadable.initReaction();
    return () => {
      toursStore.instanceLoadable.destroy();
    };
  }, []);

  return (
    <PagesBox>
      {isReady && (
        <>
          <PagesHeader
            searcherStore={toursSearcherStore}
            sort={{
              whoSort: [
                { name: "NAME", name_field: "title" },
                { name: "ID", name_field: "id" },
              ],
              arraySort: toursStore.tours,
              returnSort: (sorted, sortFn) => {
                breadCrumbs.sortFn = sortFn;
                breadCrumbs.setItems<Tour>(sorted as Tour[]);
              },
            }}
          >
            <TematicalColorButton
              disabled={false}
              icon={<PlusIcon />}
              onClick={() => tourContentState.action("add")}
            >
              Добавить тур
            </TematicalColorButton>
          </PagesHeader>
          <PagesBody>
            {breadCrumbs && <BreadCrumbs breadCrumbs={breadCrumbs} />}
            {breadCrumbs.currentItems.length ? (
              <div className={styles.tours}>
                {breadCrumbs.currentItems.map((tour) => (
                  <TourItem key={tour.id} tour={tour} />
                ))}
              </div>
            ) : (
              <NotFound title="Туры не найдены" />
            )}

            {breadCrumbs && <BreadCrumbs breadCrumbs={breadCrumbs} />}
          </PagesBody>
          <Popup />
        </>
      )}
      {!hideLoader && (
        <DefaultLoader elementIsReady={isReady} callBackEndAnimation={() => setHideLoader(true)} />
      )}
    </PagesBox>
  );
});
