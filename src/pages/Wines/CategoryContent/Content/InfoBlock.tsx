import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import styles from "./CategoryContent.module.css";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import { CategoriesStore } from "@/stores/CategoriesStore";
import ArrowIcon from "@/assets/icons/common/arrow-breadcrumbs.svg?react";
import { ProductsStore } from "@/stores/ProductsStore";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { observer } from "mobx-react-lite";
import HideIcon from "@/assets/icons/common/close.svg?react";

interface Props {
  handleCancel: () => void;
}

export const InfoBlock = observer(({ handleCancel }: Props) => {
  return (
    <div className={styles.infoBlock} style={{ width: "100%" }}>
      <div className={styles.pallet}></div>
      <TematicalColorButton icon={<HideIcon />} onClick={() => handleCancel()}>
        Скрыть подсказку
      </TematicalColorButton>
      <DefaultReference
        style={{ width: "100%", backgroundColor: "rgba(255, 255, 255, .03)" }}
        title="Информация по настройке категорий"
      >
        <span style={{ color: "var(--global-warning-color)" }}>
          Ниже представлен пример: слева - обложка, справа - подложка. На подложке установлен продукт для
          визуализации расположения
        </span>
      </DefaultReference>
      <div className={styles.perTopInfo}>
        <div className={styles.coverInfo}>
          <DefaultObserveImage src_image={`${CategoriesStore.defaultCover}/default.png`} alt="" />
          <DefaultReference
            style={{ width: "100%", backgroundColor: "rgba(255, 255, 255, .03)" }}
            title="Обложка"
          >
            <span style={{ color: "var(--global-warning-color)" }}>
              Отображается на странице, где представлены все категории. У каждой категории своя обложка.
              Обложки, как и подложки можно устанавливать новые, либо брать из коллекции.
            </span>
          </DefaultReference>
        </div>
        <div className={styles.centralInfo}>
          <ArrowIcon />
          <span>Категория включает в себя 2 типа изображений</span>

          <ArrowIcon />
        </div>
        <div className={styles.substrateInfo}>
          <section className={styles.sectionDefaultProduct}>
            <DefaultObserveImage src_image={ProductsStore.defaultImage} />
          </section>
          <DefaultObserveImage src_image={`${CategoriesStore.defaultSubstrate}/default.png`} alt="" />
          <DefaultReference
            style={{ width: "100%", backgroundColor: "rgba(255, 255, 255, .03)" }}
            title="Подложка"
          >
            <span style={{ color: "var(--global-warning-color)" }}>
              Отображается на странице, где представлены все товары конкретной категории. У каждой категории
              своя, единственная установленная подложка для любого товара.
            </span>
          </DefaultReference>
        </div>
      </div>
    </div>
  );
});
