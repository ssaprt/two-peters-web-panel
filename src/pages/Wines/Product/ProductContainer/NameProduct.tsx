import { Product } from "@/stores/ProductsStore";
import styles from "../ProductContent/ProductsContent.module.css";
import { observer } from "mobx-react-lite";

interface NameProductProps {
  product: Product;
}

export const NameProduct = observer(({ product }: NameProductProps) => {
  return (
    <div className={styles.nameProduct}>
      <span>{product.name_wine}</span>
      <div className={styles.price}>
        <span>Цена</span>
        <p>{product.price} P</p>
      </div>
    </div>
  );
});
