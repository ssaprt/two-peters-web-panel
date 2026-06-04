import { ComponentType, lazy, Suspense } from "react";
import { TabsForPagesContent } from "../TabsForPagesContent/TabsForPagesContent";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import IconCovers from "@/assets/icons/common/video.svg?react";

const PagesVideoContentOverlay = lazy(() =>
  import("./PagesVideoContent/PagesVideoContentOverlay").then((module) => ({
    default: module.PagesVideoContentOverlay as ComponentType,
  })),
);

export const PagesVideo = () => {
  return (
    <TabsForPagesContent
      tabs={{
        list: "Список видеообложек",
      }}
      icons={{
        list: <IconCovers />,
      }}
      path="addresses"
    >
      {{
        list: (
          <Suspense fallback={<DefaultLoader />}>
            <PagesVideoContentOverlay />
          </Suspense>
        ),
      }}
    </TabsForPagesContent>
  );
};
