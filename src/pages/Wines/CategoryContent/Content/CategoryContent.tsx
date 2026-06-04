import styles from "./CategoryContent.module.css";
import { PagesBox } from "@/components/overlays/OverlayPages/PagesBox";
import { PagesHeader } from "@/components/overlays/OverlayPages/PagesHeader";
import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { PagesBody } from "@/components/overlays/OverlayPages/PagesBody";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { categoriesSearcherStore } from "@/stores/SearcherStore";
import EyeIcon from "@/assets/icons/common/eye.svg?react";
import { observer } from "mobx-react-lite";
import { Popup } from "./Popup";
import { List } from "./List";
import { categoriesContentState } from "@/stores/ComponentsState/CategoriesContentState";
import { categoriesStore } from "@/stores/CategoriesStore";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { useEffect, useState } from "react";

export const CategoryContent = observer(() => {
  const [hideLoader, setHideLoader] = useState(false);
  console.log("render CategoryContent");

  useEffect(() => {
    categoriesStore.instanceLoadable.initReaction();
    return () => {
      categoriesStore.instanceLoadable.destroy();
    };
  }, []);

  return (
    <PagesBox>
      {categoriesStore.instanceLoadable.getLoadStore && (
        <>
          <PagesHeader searcherStore={categoriesSearcherStore}>
            <div className={styles.actionsBlock}>
              <TematicalColorButton
                onClick={() => categoriesContentState.handleAction("info")}
                icon={<EyeIcon />}
              >
                Показать подсказку
              </TematicalColorButton>
              <div className={styles.addNewProduct}>
                <TematicalColorButton
                  onClick={() => categoriesContentState.handleAction("add")}
                  icon={<PlusIcon />}
                >
                  Создать новую категорию
                </TematicalColorButton>
              </div>
            </div>
          </PagesHeader>

          <PagesBody>
            <div className={styles.overlayCategories}>
              <List />
            </div>

            <Popup />
          </PagesBody>
        </>
      )}

      {!hideLoader && (
        <DefaultLoader
          elementIsReady={categoriesStore.instanceLoadable.getLoadStore}
          callBackEndAnimation={() => setHideLoader(true)}
        />
      )}
    </PagesBox>
  );
});
