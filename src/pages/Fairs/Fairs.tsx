import { observer } from "mobx-react-lite";
import styles from "./Fairs.module.css";
import { TabsForPagesContent } from "../TabsForPagesContent/TabsForPagesContent";
import { ComponentType, Suspense, lazy } from "react";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import IconFair from "@/assets/icons/common/fairs.svg?react";

const ListFairs = lazy(() =>
  import("./ListFairs/ListFairs/ListFairs").then((module) => ({
    default: module.ListFairs as ComponentType,
  }))
);

export const Fairs = observer(() => {
  return (
    <div className={styles.fairs}>
      <TabsForPagesContent
        tabs={{
          list: "Список событий",
        }}
        icons={{
          list: <IconFair />,
        }}
        path="fairs"
      >
        {{
          list: (
            <Suspense fallback={<DefaultLoader />}>
              <ListFairs />
            </Suspense>
          ),
        }}
      </TabsForPagesContent>
    </div>
  );
});
