import styles from "../ProductContent/ProductsContent.module.css";
import { Product } from "@/stores/ProductsStore";
import { DefaultSwitch } from "@/components/switch/DefaultSwitch/DefaultSwitch";
import { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { productContentState } from "@/stores/ComponentsState/ProductContentState";
import { addNotification } from "@/utils/addNotification";

interface RightTopProps {
  product: Product;
}

export const RightTop = observer(({ product }: RightTopProps) => {
  const [loadingActive, setLoadingActive] = useState(false);
  const [loadingBuy, setLoadingBuy] = useState(false);

  useEffect(() => {
    setLoadingActive(false);
    if (loadingActive) {
      addNotification({
        message: (
          <span>
            Продукт <b>{product.name_wine}</b> теперь {product.active === 1 ? "видно" : "не видно"} на сайте
          </span>
        ),
        type: "success",
      });
    }
  }, [product.active]);

  useEffect(() => {
    setLoadingBuy(false);
    if (loadingBuy) {
      addNotification({
        message: (
          <span>
            Продукт <b>{product.name_wine}</b> теперь {product.buy === 1 ? "" : "не"} имеет кнопку "купить" на
            сайте
          </span>
        ),
        type: "success",
      });
    }
  }, [product.buy]);

  return (
    <div className={styles.rightTop}>
      <div className={styles.topNameAndActionsSection}>
        <span>Видимость на сайте</span>
        <DefaultSwitch
          loading={loadingActive}
          disabled={!productContentState.PERMISSIONS_PRODUCT.edit}
          switchTriggerValue={product.active === 1}
          returnValueFn={() => {
            setLoadingActive(true);
            product.setSwitch("active");
          }}
        />
      </div>

      <div className={styles.topNameAndActionsSection}>
        <span>Кнопка "купить" на сайте</span>
        <DefaultSwitch
          loading={loadingBuy}
          disabled={!productContentState.PERMISSIONS_PRODUCT.edit}
          switchTriggerValue={product.buy === 1}
          returnValueFn={() => {
            setLoadingBuy(true);
            product.setSwitch("buy");
          }}
        />
      </div>
    </div>
  );
});
