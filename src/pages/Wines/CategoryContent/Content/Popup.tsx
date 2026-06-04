import { observer } from "mobx-react-lite";
import styles from "./CategoryContent.module.css";
import { OverlayForNodeContent } from "@/components/modals/OverlayForNodeContent/OverlayForNodeContent";
import { FormEditCategory } from "../FormEditCategory/FormEditCategory";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { SaveFilled } from "@ant-design/icons";
import { formActionsCategoryStore } from "@/stores/FormActionsCategoryStore";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { InfoBlock } from "./InfoBlock";
import { useOperationModalCategories } from "@/hooks/useOperationModal/useOperationModalCategories";
import { categoriesContentState } from "@/stores/ComponentsState/CategoriesContentState";

export const Popup = observer(() => {
  const { utilsData, modalData } = useOperationModalCategories();
  return (
    modalData.openModal && (
      <OverlayForNodeContent
        modalData={modalData}
        utilsData={utilsData}
        style={{
          padding:
            categoriesContentState.ACTION_CATEGORY === "add" ||
            categoriesContentState.ACTION_CATEGORY === "info"
              ? "0px"
              : "20px",
        }}
      >
        {categoriesContentState.ACTION_CATEGORY === "info" && (
          <InfoBlock handleCancel={categoriesContentState.handleCancel} />
        )}

        {categoriesContentState.ACTION_CATEGORY === "add" && categoriesContentState.CURRENT_EDIT_CATEGORY && (
          <FormEditCategory modalData={modalData} category={categoriesContentState.CURRENT_EDIT_CATEGORY} />
        )}

        {categoriesContentState.ACTION_CATEGORY === "edit" &&
          categoriesContentState.CURRENT_EDIT_CATEGORY && (
            <FormEditCategory modalData={modalData} category={categoriesContentState.CURRENT_EDIT_CATEGORY} />
          )}

        {categoriesContentState.ACTION_CATEGORY === "edit" ||
        categoriesContentState.ACTION_CATEGORY === "add" ? (
          <div className={`${styles.buttons} ${styles.popup}`}>
            <TematicalColorButton
              icon={<SaveFilled />}
              onClick={() => {
                utilsData.workWithCategory(formActionsCategoryStore.new_category ? "add" : "edit");
                categoriesContentState.setCurrentEditCategory(null);
              }}
            >
              Сохранить
            </TematicalColorButton>
            <CancelButton onClick={categoriesContentState.handleCancel}>Отменить</CancelButton>
          </div>
        ) : null}

        {categoriesContentState.ACTION_CATEGORY === "delete" && (
          <>
            <DefaultReference title="УДАЛЕНИЕ" style={{ width: "100%" }}>
              Вы действительно хотите удалить категорию?
            </DefaultReference>
            <div className={styles.buttonsDelete}>
              <SaveButton
                onClick={() => {
                  utilsData.workWithCategory("delete");
                }}
              >
                Подтвердить
              </SaveButton>
              <CancelButton
                onClick={() => {
                  categoriesContentState.handleCancel();
                }}
              >
                Отменить
              </CancelButton>
            </div>
          </>
        )}
      </OverlayForNodeContent>
    )
  );
});
