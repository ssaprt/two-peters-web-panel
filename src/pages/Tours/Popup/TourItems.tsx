import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { observer } from "mobx-react-lite";
import { TourItem } from "./TourItem";
import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import ParametrIcon from "@/assets/icons/tours/item.svg?react";
import { OverlayBoxTour } from "@/components/overlays/Tours/OverlayBoxTour/OverlayBoxTour";
import { TitleSectionTour } from "@/components/overlays/Tours/TitleSectionTour/TitleSectionTour";
import { OverlayScrollTour } from "@/components/overlays/Tours/OverlayScrollTour/OverlayScrollTour";
import { ScrollBoxTour } from "@/components/overlays/Tours/ScrollBoxTour/ScrollBoxTour";

export const TourItems = observer(({ mounted }: { mounted: boolean }) => {
  const sets = tourContentState.tour.blocks.filter((block) => block.type === "tour");

  return (
    <OverlayBoxTour>
      <TitleSectionTour>
        <span>Сэты посещений</span>
        <SaveButton icon={<PlusIcon />} onClick={tourContentState.addNewSet}>
          Добавить
        </SaveButton>
      </TitleSectionTour>
      <OverlayScrollTour>
        <ScrollBoxTour>
          {sets.length ? (
            sets.map(
              (block) => block.type === "tour" && <TourItem mounted={mounted} key={block.id} tour={block} />,
            )
          ) : (
            <NotFound title="Нет сэтов" icon={<ParametrIcon />} />
          )}
        </ScrollBoxTour>
      </OverlayScrollTour>
    </OverlayBoxTour>
  );
});
