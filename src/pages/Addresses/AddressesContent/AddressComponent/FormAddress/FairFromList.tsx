import { observer } from "mobx-react-lite";
import styles from "./FormAddress.module.css";
import { fairsStore } from "@/stores/FairsStore";
import { parseFairDates } from "@/pages/Fairs/ListFairs/FairContainer/parseFairDates";
import { addressesContentState } from "@/stores/ComponentsState/AddressesContentState";

interface Props {
  f: number;
}

export const FairFromList = observer(({ f }: Props) => {
  // Получаем ярмарку один раз вместо многократных вызовов
  const fair = fairsStore.getFairFromId(f);

  if (!fair) return null;

  const dates = parseFairDates(fair.date_start, fair.date_end);

  return (
    <div
      className={styles.fairr}
      data-tooltip={fair.title_article}
      data-bgcolor="var(--global-color-link)"
      onClick={() => addressesContentState.handleActionFair(f)}
    >
      <span>{`(${dates.dateStart} - ${dates.dateEnd}) ${fair.title_article}`}</span>
    </div>
  );
});
