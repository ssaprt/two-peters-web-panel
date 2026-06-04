import { observer } from "mobx-react-lite";
import { TabsForPagesContent } from "../TabsForPagesContent/TabsForPagesContent";
import { ComponentType, Suspense, lazy } from "react";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import IconAddresses from "@/assets/icons/common/addresses.svg?react";

const AddressesContent = lazy(() =>
  import("./AddressesContent/AddressesContent").then((module) => ({
    default: module.OverlayAddresses as ComponentType,
  }))
);

export const Addresses = observer(() => {
  return (
    <TabsForPagesContent
      tabs={{
        list: "Список адресов",
      }}
      icons={{
        list: <IconAddresses />,
      }}
      path="addresses"
    >
      {{
        list: (
          <Suspense fallback={<DefaultLoader />}>
            <AddressesContent />
          </Suspense>
        ),
      }}
    </TabsForPagesContent>
  );
});
