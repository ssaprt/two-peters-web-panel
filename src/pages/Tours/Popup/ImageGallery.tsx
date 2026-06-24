import ImageIcon from "@/assets/icons/common/image.svg?react";
import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import { OverlayBoxTour } from "@/components/overlays/Tours/OverlayBoxTour/OverlayBoxTour";
import { OverlayScrollTour } from "@/components/overlays/Tours/OverlayScrollTour/OverlayScrollTour";
import { ScrollBoxTour } from "@/components/overlays/Tours/ScrollBoxTour/ScrollBoxTour";
import { TitleSectionTour } from "@/components/overlays/Tours/TitleSectionTour/TitleSectionTour";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { useImagePreview } from "@/hooks/useImagePreview";
import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { Image } from "./Image";

export const ImageGallery = observer(({ mounted }: { mounted: boolean }) => {
  const { change, clear, file, preview } = useImagePreview();

  useEffect(() => {
    if (file && preview) {
      tourContentState.addImage(file, preview ?? null, clear);
    }
  }, [file, preview, clear]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    change(e);
    e.target.value = "";
  };

  return (
    <OverlayBoxTour>
      <TitleSectionTour>
        <span>Галерея фото\видео</span>
        <SaveButton icon={<PlusIcon />}>
          <input
            hidden
            type="file"
            id="new_img"
            onChange={onChange}
            accept="image/png, image/webp, image/jpeg"
          />
          <label htmlFor="new_img">Добавить</label>
        </SaveButton>
      </TitleSectionTour>
      <DefaultReference style={{ width: "calc(100% - 20px)", margin: "10px" }}>
        Разрешены расширения WEBP(фото + видео), PNG, JPG. Соотношение сторон 16/9
      </DefaultReference>
      <OverlayScrollTour>
        {tourContentState.tour.images.length > 0 ? (
          <ScrollBoxTour>
            {tourContentState.tour.images.map((image) => (
              <Image key={`image_${image.id}`} image={image} mounted={mounted} />
            ))}
          </ScrollBoxTour>
        ) : (
          <NotFound title="Нет медиа файлов" icon={<ImageIcon />} />
        )}
      </OverlayScrollTour>
    </OverlayBoxTour>
  );
});
