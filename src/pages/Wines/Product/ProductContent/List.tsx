import { observer } from "mobx-react-lite";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import { ProductContainer } from "../ProductContainer/ProductContainer";
import { useProductContent } from "@/hooks/ProductContent/useProductContent";

export const List = observer(() => {
  const { breadCrumbs } = useProductContent();

  return breadCrumbs.currentItems.length ? (
    breadCrumbs.currentItems.map((product) => <ProductContainer key={product.id} product={product} />)
  ) : (
    <NotFound />
  );
});
