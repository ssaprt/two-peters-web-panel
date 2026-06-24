import DownloadIcon from "@/assets/icons/common/download.svg?react";
import BackIcon from "@/assets/icons/common/return.svg?react";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import { SelectImagePopup } from "@/components/select/SelectImages/SelectImagePopup";
import { Category } from "@/stores/CategoriesStore";
import { substratesStore } from "@/stores/CoversOrSubstratesStore";
import { ProductsStore } from "@/stores/ProductsStore";
import { observer } from "mobx-react-lite";
import styles from "../Content/CategoryContent.module.css";

interface SubstrateProps {
  finalPreview: Record<string, string>;
  category: Category;
  clearSubstrate: () => void;
  fileSubstrate: File | null;
  //eslint-disable-next-line @typescript-eslint/no-explicit-any
  changeSubstrate: (e: any) => void;
  //eslint-disable-next-line @typescript-eslint/no-explicit-any
  handleChangeSubstrate: (e: any) => void;
}

export const Substrate = observer(
  ({
    finalPreview,
    category,
    clearSubstrate,
    fileSubstrate,
    changeSubstrate,
    handleChangeSubstrate,
  }: SubstrateProps) => {
    return (
      <div className={styles.substrate}>
        <section className={styles.sectionDefaultProduct}>
          <DefaultObserveImage src_image={ProductsStore.defaultImage} />
        </section>
        <DefaultObserveImage src_image={finalPreview.substrate} alt={category.name} />
        <div className={styles.substrateButtons}>
          {fileSubstrate ? (
            <TematicalColorButton onClick={clearSubstrate} icon={<BackIcon />}>
              Вернуть изначальное фото
            </TematicalColorButton>
          ) : (
            <TematicalColorButton icon={<DownloadIcon />}>
              <label htmlFor="change-new-substrate">Загрузить новую подложку</label>
              <input
                type="file"
                accept="image/png, image/webp, image/svg+xml, image/jpeg"
                hidden
                id="change-new-substrate"
                onChange={handleChangeSubstrate}
              />
            </TematicalColorButton>
          )}
          <SelectImagePopup
            title="Выбрать из коллекции"
            imagesList={Array.from(
              substratesStore.instances.map((instance) => `${instance.path}${instance.filename}`),
            )}
            onImageSelect={(file) => {
              if (file) {
                // Изображение выбрано - можно вставить в src
                changeSubstrate(file);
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
