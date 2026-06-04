import styles from "../ProductContent/ProductsContent.module.css";
import { Product } from "@/stores/ProductsStore";

import { NameProduct } from "./NameProduct";
import { ActionButtons } from "./ActionButtons";
import { AwardsMap } from "./AwardsMap";
import { Right } from "./Right";
import { RightTop } from "./RightTop";
import { Left } from "./Left";
import { observer } from "mobx-react-lite";

interface Props {
  product: Product;
}

export const ProductContainer = observer(({ product }: Props) => {
  return (
    <div className={styles.product} key={`product-${product.id}`}>
      <div className={styles.topNameAndActions}>
        <NameProduct product={product} />
        <ActionButtons product={product} />
        <AwardsMap awards={product.awards} />
      </div>

      <Left product={product} />
      <Right product={product} />
      <RightTop product={product} />
    </div>
  );
});
