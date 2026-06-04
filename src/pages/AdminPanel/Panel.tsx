import { observer } from "mobx-react-lite";
import { TabsForPagesContent } from "../TabsForPagesContent/TabsForPagesContent";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import IconNotes from "@/assets/icons/admin/notepad.svg?react";
import { Suspense } from "react";
import { NotePatches } from "./NotePatches/NotePatches";

export const Panel = observer(() => {
  return (
    <TabsForPagesContent
      tabs={{
        list: "Работа с обновлениями",
      }}
      icons={{
        list: <IconNotes />,
      }}
      path="adminPanel"
    >
      {{
        list: (
          <Suspense fallback={<DefaultLoader />}>
            <NotePatches />
          </Suspense>
        ),
      }}
    </TabsForPagesContent>
  );
});
