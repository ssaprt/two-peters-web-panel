import { observer } from "mobx-react-lite";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import { useListFairsActions } from "@/hooks/Fairs/useListFairsActions";
import { FairContainer } from "../FairContainer/FairContainer";

export const List = observer(() => {
  const breadCrumbs = useListFairsActions();

  return breadCrumbs.currentItems.length ? (
    breadCrumbs.currentItems.map((fair) => <FairContainer key={fair.id + "fair"} fair={fair} />)
  ) : (
    <NotFound />
  );
});
