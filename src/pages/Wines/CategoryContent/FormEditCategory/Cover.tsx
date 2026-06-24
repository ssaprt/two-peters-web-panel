import DownloadIcon from "@/assets/icons/common/download.svg?react";
import BackIcon from "@/assets/icons/common/return.svg?react";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import { SelectImagePopup } from "@/components/select/SelectImages/SelectImagePopup";
import { Category } from "@/stores/CategoriesStore";
import { coversStore } from "@/stores/CoversOrSubstratesStore";
import { observer } from "mobx-react-lite";
import styles from "../Content/CategoryContent.module.css";

interface CoverProps {
  finalPreview: Record<string, string>;
  category: Category;
  clearCover: () => void;
  fileCover: File | null;
  //eslint-disable-next-line @typescript-eslint/no-explicit-any
  changeCover: (e: any) => void;
  //eslint-disable-next-line @typescript-eslint/no-explicit-any
  handleChangeCover: (e: any) => void;
}

export const Cover = observer(
  ({ finalPreview, category, clearCover, fileCover, changeCover, handleChangeCover }: CoverProps) => {
    return (
      <div className={styles.cover}>
        <DefaultObserveImage src_image={finalPreview.cover} alt={category.name} />

        <div className={styles.coverButtons}>
          {fileCover ? (
            <TematicalColorButton icon={<BackIcon />} onClick={clearCover}>
              Вернуть изначальное фото
            </TematicalColorButton>
          ) : (
            <TematicalColorButton icon={<DownloadIcon />}>
              <label htmlFor="change-new-cover">Загрузить новую обложку</label>
              <input
                type="file"
                accept="image/png, image/webp, image/svg+xml, image/jpeg"
                hidden
                id="change-new-cover"
                onChange={handleChangeCover}
              />
            </TematicalColorButton>
          )}

          <SelectImagePopup
            title="Выбрать из коллекции"
            imagesList={Array.from(
              coversStore.instances.map((instance) => `${instance.path}${instance.filename}`),
            )}
            onImageSelect={(file) => {
              if (file) {
                // Изображение выбрано - можно вставить в src
                changeCover(file);
              } else {
                // Попап закрыт без выбора
                console.log("Выбор отменен");
              }
            }}
          />
        </div>
      </div>
    );
  },
);
