import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { BreadCrumbs } from "@/components/breadcrumbs/BreadCrumbs";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { PagesBody } from "@/components/overlays/OverlayPages/PagesBody";
import { PagesBox } from "@/components/overlays/OverlayPages/PagesBox";
import { PagesHeader } from "@/components/overlays/OverlayPages/PagesHeader";
import { useProductContent } from "@/hooks/ProductContent/useProductContent";
import { categoriesStore } from "@/stores/CategoriesStore";
import { productContentState } from "@/stores/ComponentsState/ProductContentState";
import { fairsStore } from "@/stores/FairsStore";
import { Product, productsStore } from "@/stores/ProductsStore";
import { useGetReviewsTreeQuery } from "@/stores/redux/api/reviewsApi";
import { productsSearcherStore } from "@/stores/SearcherStore";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import { List } from "./List";
import { Popup } from "./Popup";
import styles from "./ProductsContent.module.css";

export const ProductsContent = observer(() => {
  const { breadCrumbs } = useProductContent();
  const [hideLoader, setHideLoader] = useState(false);

  const { data } = useGetReviewsTreeQuery(
    { entityType: "product" },
    {
      pollingInterval: 60000,
    },
  );

  useEffect(() => {
    if (data?.reviews) {
      productsStore.setReviews(data.reviews);
    }
  }, [data]);

  const isReady =
    productsStore.instanceLoadable.getLoadStore &&
    categoriesStore.instanceLoadable.getLoadStore &&
    fairsStore.instanceLoadable.getLoadStore;

  useEffect(() => {
    productsStore.instanceLoadable.initReaction();
    categoriesStore.instanceLoadable.initReaction();
    fairsStore.instanceLoadable.initReaction();
    return () => {
      productsStore.instanceLoadable.destroy();
      categoriesStore.instanceLoadable.destroy();
      fairsStore.instanceLoadable.destroy();
    };
  }, []);

  console.log("render ProductsContent");

  return (
    <PagesBox>
      {isReady && (
        <>
          <PagesHeader
            searcherStore={productsSearcherStore}
            sort={{
              whoSort: [
                { name: "NAME", name_field: "name_wine" },
                { name: "ID", name_field: "id" },
                { name: "PRICE", name_field: "price" },
                { name: "SORT", name_field: "sort" },
                { name: "HARVEST", name_field: "origin" },
                { name: "AWARDS", name_field: "awards" },
                { name: "COLOR", name_field: "type" },
                { name: "DEGREE", name_field: "spirt" },
                { name: "REVIEWS", name_field: "reviews" },
              ],
              arraySort: productsSearcherStore.filterList,
              returnSort: (sorted, sortFn) => {
                breadCrumbs.sortFn = sortFn;
                breadCrumbs.setItems<Product>(sorted as Product[]);
              },
            }}
          >
            <div className={styles.actionsBlock}>
              <div className={styles.addNewProduct}>
                <TematicalColorButton
                  onClick={() => productContentState.handleAction("add")}
                  icon={<PlusIcon />}
                >
                  Создать новый продукт
                </TematicalColorButton>
              </div>
            </div>
          </PagesHeader>

          <PagesBody>
            <BreadCrumbs breadCrumbs={breadCrumbs} />
            <List />
            <Popup />
            <BreadCrumbs breadCrumbs={breadCrumbs} />
          </PagesBody>
        </>
      )}

      {!hideLoader && (
        <DefaultLoader elementIsReady={isReady} callBackEndAnimation={() => setHideLoader(true)} />
      )}
    </PagesBox>
  );
});
