import { observer } from "mobx-react-lite";
import styles from "./StatisticVisit.module.css";

import { visitStore } from "@/stores/VisitStore";
import { useEffect, useState } from "react";
import { Top } from "./Top";
import { Body } from "./Body";
import { Navigation } from "./Navigation";

export const StatisticVisit = observer(() => {
  const [hideLoader, setHideLoader] = useState(false);
  const completed = !visitStore.loading && visitStore.instanceLoadable.getLoadStore;

  useEffect(() => {
    visitStore.instanceLoadable.initReaction();
    return () => {
      visitStore.instanceLoadable.destroy();
    };
  }, []);

  return (
    <div className={styles.root}>
      <Top setHideLoader={() => setHideLoader(false)} />

      <Body completed={completed} hideLoader={hideLoader} setHideLoader={setHideLoader} />
      <Navigation isClickForBack={() => setHideLoader(false)} />
    </div>
  );
});
