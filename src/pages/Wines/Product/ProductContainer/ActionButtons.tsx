import { Product } from "@/stores/ProductsStore";
import styles from "../ProductContent/ProductsContent.module.css";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import Delete from "@/assets/icons/common/delete.svg?react";
import EditIcon from "@/assets/icons/common/edit.svg?react";
import { observer } from "mobx-react-lite";
import { productContentState } from "@/stores/ComponentsState/ProductContentState";

interface ActionButtonsProps {
  product: Product;
}

export const ActionButtons = observer(({ product }: ActionButtonsProps) => {
  return (
    <>
      <SaveButton
        disabled={!productContentState.PERMISSIONS_PRODUCT.edit}
        onClick={() => productContentState.handleAction("edit", product)}
        icon={<EditIcon />}
      ></SaveButton>

      <div className={styles.actions}>
        <CancelButton
          disabled={!productContentState.PERMISSIONS_PRODUCT.delete}
          onClick={() => productContentState.handleAction("delete", product)}
          icon={<Delete />}
        ></CancelButton>
      </div>
    </>
  );
});
