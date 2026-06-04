import { observer } from "mobx-react-lite";
import styles from "./ProductsContent.module.css";
import { OverlayForNodeContent } from "@/components/modals/OverlayForNodeContent/OverlayForNodeContent";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { productsUtils } from "@/stores/ProductsStore";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { FormEditProduct } from "../../FormEditProduct/FormEditProduct";
import { editAndAddProductStore } from "@/stores/EditAndAddProductStore";
import { productContentState } from "@/stores/ComponentsState/ProductContentState";
import { useOperationModalForProducts } from "@/hooks/useOperationModal/useOperationModalForProducts";

export const Popup = observer(() => {
  const { utilsData, modalData } = useOperationModalForProducts();

  return (
    modalData.openModal && (
      <OverlayForNodeContent
        modalData={modalData}
        utilsData={utilsData}
        style={
          productContentState.ACTIVE_PRODUCT !== null
            ? !editAndAddProductStore.action
              ? {
                  width: "auto",
                  height: "94%",
                  display: "flex",
                  flexDirection: "row",
                  flexWrap: "nowrap",
                  justifyContent: "normal",
                  alignItems: "normal",
                  alignContent: "normal",
                  padding: "0px",
                }
              : {
                  width: "300px",
                  height: "300px",
                }
            : {}
        }
      >
        {productContentState.DELETE_ACTION && (
          <>
            <DefaultReference title="УДАЛЕНИЕ" style={{ width: "100%" }}>
              Вы действительно хотите удалить продукт?
            </DefaultReference>
            <div className={styles.buttonsDelete}>
              <SaveButton
                onClick={() => {
                  productsUtils.setProduct({ id: productContentState.DELETE_ID || 0 }, "delete-product");
                  productContentState.setDeleteAction(false);
                }}
              >
                Подтвердить
              </SaveButton>
              <CancelButton
                onClick={() => {
                  productContentState.modal.isHide();
                  productContentState.setDeleteAction(false);
                  productContentState.setDeleteID(null);
                }}
              >
                Отменить
              </CancelButton>
            </div>
          </>
        )}
        {productContentState.ACTIVE_PRODUCT !== null && (
          <FormEditProduct
            key={
              productContentState.ACTIVE_PRODUCT === "create"
                ? "create"
                : productContentState.ACTIVE_PRODUCT.id
            }
            prod={productContentState.ACTIVE_PRODUCT === "create" ? null : productContentState.ACTIVE_PRODUCT}
            permissions={productContentState.PERMISSIONS_PRODUCT}
            backAction={() => productContentState.setActiveProduct(null)}
            modalData={modalData}
          />
        )}
      </OverlayForNodeContent>
    )
  );
});
