import { Reviews } from "@/components/reviews/Reviews/Reviews";
import { categoriesStore } from "@/stores/CategoriesStore";
import { Product } from "@/stores/ProductsStore";
import { observer } from "mobx-react-lite";
import styles from "../ProductContent/ProductsContent.module.css";

interface RightProps {
  product: Product;
}

export const Right = observer(({ product }: RightProps) => {
  return (
    <div className={styles.right}>
      <div className={styles.description}>{product.description}</div>
      <Reviews entity_id={product.id} entity_type="product" name={product.name_wine} />
      <div className={styles.rightHeader}>
        <div className={styles.rightHeaderSection}>
          <span>категория</span>
          <p>{categoriesStore.getCategoryFromId(Number(product.parent_category))?.name || "-"}</p>
        </div>
        <div className={styles.rightHeaderSection}>
          <span>тип\цвет</span>
          <p>{product.type || "-"}</p>
        </div>
        <div className={styles.rightHeaderSection}>
          <span>сорт</span>
          <p>{product.sort || "-"}</p>
        </div>
        <div className={styles.rightHeaderSection}>
          <span>год урожая</span>
          <p>{product.origin || "-"}</p>
        </div>
        <div className={styles.rightHeaderSection}>
          <span>спирт в %</span>
          <p>{product.spirt || "-"}</p>
        </div>
        <div className={styles.rightHeaderSection}>
          <span>выдержка</span>
          <p>{product.seading || "-"}</p>
        </div>
        <div className={styles.rightHeaderSection}>
          <span>объем в мл</span>
          <p>{product.mass || "-"}</p>
        </div>
      </div>
      {/* <div className={styles.hr}></div> */}
    </div>
  );
});
