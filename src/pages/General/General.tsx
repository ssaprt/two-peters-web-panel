//import styles from "./General.module.css";
import { DefaultScrollBar } from "@/components/scrollbar/DefaultScrollBar/DefaultScrollBar";
import { StatisticVisit } from "./StatisticVisit/StatisticVisit";
import { observer } from "mobx-react-lite";

const SCROLLBAR_PROPS = {
  sizeHeight: 94,
  scrollBar: {
    width: 6,
    positionMode: "over" as const,
  },
  track: {
    style: {
      borderRadius: "8px" as const,
      backgroundColor: "rgba(255, 255, 255, 0.15)",
    },
  },
  thumb: {
    width: 4,
    style: {
      borderRadius: "8px" as const,
      backgroundColor: "rgba(255, 255, 255, .2)",
    },
    boxShadowOnHover: "none",
  },
};

export const General = observer(() => {
  return (
    <div className="wrapper with-bg">
      <div className="scroll">
        <StatisticVisit />
      </div>
      <DefaultScrollBar {...SCROLLBAR_PROPS} />
    </div>
  );
});
