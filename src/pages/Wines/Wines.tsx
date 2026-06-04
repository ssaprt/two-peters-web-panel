import { TabsForPagesContent } from "../TabsForPagesContent/TabsForPagesContent";
//icons
import WinesIcon from "@/assets/icons/common/wines.svg?react";
import ListIcon from "@/assets/icons/common/list.svg?react";
import { ComponentType, Suspense, lazy } from "react";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import CoverIcon from "@/assets/icons/common/cover.svg?react";
import SubStrateIcon from "@/assets/icons/common/substrate.svg?react";

const ProductsContent = lazy(() =>
  import("./Product/ProductContent/ProductsContent").then((module) => ({
    default: module.ProductsContent as ComponentType,
  }))
);

const CategoryContent = lazy(() =>
  import("./CategoryContent/Content/CategoryContent").then((module) => ({
    default: module.CategoryContent as ComponentType,
  }))
);

const CollectionCovers = lazy(() =>
  import("./CategoryContent/CollectionCovers/CollectionCovers").then((module) => ({
    default: module.CollectionCovers as ComponentType,
  }))
);

const CollectionSubStrate = lazy(() =>
  import("./CategoryContent/CollectionSubStrates/CollectionSubStrates").then((module) => ({
    default: module.CollectionSubStrates as ComponentType,
  }))
);

export const Wines = () => {
  return (
    <>
      <TabsForPagesContent
        tabs={{
          wines: "Вино / Товары",
          category: "Категории вин / товаров",
          covers: "Обложки",
          substrates: "Подложки",
        }}
        icons={{
          wines: <WinesIcon />,
          category: <ListIcon />,
          covers: <CoverIcon />,
          substrates: <SubStrateIcon />,
        }}
        path="wines"
      >
        {{
          wines: (
            <Suspense fallback={<DefaultLoader elementIsReady={false} />}>
              <ProductsContent />
            </Suspense>
          ),
          category: (
            <Suspense fallback={<DefaultLoader elementIsReady={false} />}>
              <CategoryContent />
            </Suspense>
          ),
          covers: (
            <Suspense fallback={<DefaultLoader elementIsReady={false} />}>
              <CollectionCovers />
            </Suspense>
          ),
          substrates: (
            <Suspense fallback={<DefaultLoader elementIsReady={false} />}>
              <CollectionSubStrate />
            </Suspense>
          ),
        }}
      </TabsForPagesContent>
    </>
  );
};
