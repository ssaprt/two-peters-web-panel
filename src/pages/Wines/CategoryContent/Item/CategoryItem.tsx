import { CategoriesStore, Category, categoriesStore } from "@/stores/CategoriesStore";
import styles from "../Content/CategoryContent.module.css";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import DeleteIcon from "@/assets/icons/common/trash.svg?react";
import EditIcon from "@/assets/icons/common/edit.svg?react";
import { observer } from "mobx-react-lite";
import { DefaultSwitch } from "@/components/switch/DefaultSwitch/DefaultSwitch";
import { ProductsStore } from "@/stores/ProductsStore";
import { useEffect, useState } from "react";
import { addNotification } from "@/utils/addNotification";
interface Props {
  category: Category;
  handleBackEdit: () => void;
  handleBackDelete: () => void;
}

export const CategoryItem = observer(({ category, handleBackEdit, handleBackDelete }: Props) => {
  const [isSwitch, setIsSwitch] = useState(false);

  useEffect(() => {
    setIsSwitch(false);
    if (isSwitch) {
      addNotification({
        message: (
          <div>
            Категория <b>{category.name}</b> теперь {category.active ? "активна" : "неактивна"}
          </div>
        ),
        type: "success",
      });
    }
  }, [category.active]);

  const finalPreview = {
    cover: `${CategoriesStore.path}${category.id}/${category.cover}?v=${category.cashe}`,
    substrate: `${CategoriesStore.path}${category.id}/${category.substrate}?v=${category.cashe}`,
  };

  return (
    <div className={styles.overlayCategory}>
      <div className={styles.header}>
        <div>
          <span className={styles.name}>{category.name}</span>
          <span className={styles.spanSwitch}>Отображать категорию на сайте</span>
          <DefaultSwitch
            loading={isSwitch}
            switchTriggerValue={Number(category.active) === 1}
            returnValueFn={(value) => {
              categoriesStore.switchVisibility(category.id, value);
              setIsSwitch(true);
            }}
          />
        </div>
        <div className={styles.buttons}>
          <TematicalColorButton icon={<EditIcon />} onClick={handleBackEdit}>
            Редактировать категорию
          </TematicalColorButton>
          <CancelButton icon={<DeleteIcon className={styles.deleteIcon} />} onClick={handleBackDelete}>
            Удалить
          </CancelButton>
        </div>
      </div>

      <div className={styles.coverAndSubstrate}>
        <div className={styles.cover}>
          <DefaultObserveImage src_image={finalPreview.cover} alt={category.name} />
        </div>
        <div className={styles.substrate}>
          <section className={styles.sectionDefaultProduct}>
            <DefaultObserveImage src_image={ProductsStore.defaultImage} />
          </section>
          <DefaultObserveImage src_image={finalPreview.substrate} alt={category.name} />
        </div>
      </div>
    </div>
  );
});
