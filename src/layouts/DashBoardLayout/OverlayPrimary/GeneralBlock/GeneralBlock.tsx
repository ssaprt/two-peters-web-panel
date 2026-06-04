import { Tooltip } from "@/components/modals/Tooltip/Tooltip";
import { timeStore } from "@/stores/Time";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import styles from "./GeneralBlock.module.css";

export const GeneralBlock = observer(() => {
  useEffect(() => {
    timeStore.globalTimeRefreshStart();

    return () => {
      timeStore.globalTimeRefreshStop();
    };
  }, []);

  return (
    <main className={styles.main}>
      <Outlet />
      <Tooltip />
    </main>
  );
});
