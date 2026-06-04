import { observer } from "mobx-react-lite";
import styles from "./StatisticVisit.module.css";
import { visitStore } from "@/stores/VisitStore";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { AreaChart, CartesianGrid, YAxis } from "recharts";
import { X } from "./X";
import { Tooltip } from "./Tooltip";
import { IsArea } from "./IsArea";
import { RefLine } from "./RefLine";
export const Body = observer(
  ({
    completed,
    hideLoader,
    setHideLoader,
  }: {
    completed: boolean;
    hideLoader: boolean;
    setHideLoader: (val: boolean) => void;
  }) => {
    return (
      <div className={styles.body}>
        {completed && (
          <AreaChart
            margin={{
              top: 0,
              right: 0,
              left: -40,
              bottom: 0,
            }}
            className={styles.area}
            style={{ width: "100%", maxHeight: "100%", aspectRatio: 1.618 }}
            responsive
            data={visitStore.chartData}
            onContextMenu={(_, e) => e.preventDefault()}
          >
            <CartesianGrid />
            <X />
            <YAxis axisLine={false} tickLine={false} dataKey="value" niceTicks="adaptive" />

            <Tooltip />
            <IsArea />
            <RefLine />
          </AreaChart>
        )}
        {!hideLoader && (
          <div className={styles.loader}>
            <DefaultLoader
              callBackEndAnimation={() => setHideLoader(true)}
              elementIsReady={!visitStore.loading && visitStore.instanceLoadable.getLoadStore}
            />
          </div>
        )}
      </div>
    );
  },
);
