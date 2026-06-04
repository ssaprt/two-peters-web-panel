import { observer } from "mobx-react-lite";
import styles from "./FormAddress.module.css";
import { fairsStore } from "@/stores/FairsStore";
import { Accept } from "@/components/checkboxes/accept/Accept";
import { parseFairDates } from "@/pages/Fairs/ListFairs/FairContainer/parseFairDates";
import { addressesContentState } from "@/stores/ComponentsState/AddressesContentState";

export const IsFair = observer(({ fairId }: { fairId: number }) => {
  const fair = fairsStore.getFairFromId(fairId);

  return (
    fair && (
      <div className={styles.fair} data-tooltip={fair.title_article} data-bgcolor="var(--global-color-link)">
        <Accept
          returnValue={() => addressesContentState.handleActionFair(fairId)}
          checked={true}
          id={`${fairId}-fair`}
          title={`(${parseFairDates(fair.date_start, fair.date_end).dateStart} - ${parseFairDates(fair.date_start, fair.date_end).dateEnd}) ${fair.title_article}`}
          style={{
            activeBorder: "var(--global-color-link)",
            activeColor: "var(--global-color-link)",
          }}
        />
      </div>
    )
  );
});
