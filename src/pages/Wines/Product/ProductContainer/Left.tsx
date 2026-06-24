import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import { CategoriesStore, categoriesStore } from "@/stores/CategoriesStore";
import { Product, ProductsStore } from "@/stores/ProductsStore";
import { observer } from "mobx-react-lite";
import styles from "../ProductContent/ProductsContent.module.css";

interface LeftProps {
  product: Product;
}

export const Left = observer(({ product }: LeftProps) => {
  return (
    <div className={styles.left}>
      <div className={styles.divImg}>
        <div className={styles.sub}>
          <DefaultObserveImage
            src_image={`${CategoriesStore.path}${product.parent_category}/${
              categoriesStore.getCategoryFromId(Number(product.parent_category))?.substrate
            }`}
          />
        </div>
        <DefaultObserveImage
          src_image={
            product.img
              ? `${ProductsStore.path}/${product.id}/${product.img}?v=${product.cashe || ""}`
              : `${ProductsStore.defaultImage}?v=${product.cashe || ""}`
          }
          alt={product.name_wine}
        />
      </div>
    </div>
  );
});
