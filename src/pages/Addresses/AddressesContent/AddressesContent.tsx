import { observer } from "mobx-react-lite";
import styles from "./AddressesContent.module.css";
import { PagesBox } from "@/components/overlays/OverlayPages/PagesBox";
import { PagesHeader } from "@/components/overlays/OverlayPages/PagesHeader";
import { useAddressesContent } from "@/hooks/Addresses/useAddressesContent";
import { addressesSearcherStore } from "@/stores/SearcherStore";
import { PagesBody } from "@/components/overlays/OverlayPages/PagesBody";
import { BreadCrumbs } from "@/components/breadcrumbs/BreadCrumbs";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { FormAddress } from "./AddressComponent/FormAddress/FormAddress";
import { List } from "./List";
import { addressesContentState } from "@/stores/ComponentsState/AddressesContentState";
import { Address, addressesStore } from "@/stores/AddressesStore";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { useEffect, useState } from "react";
import { fairsStore } from "@/stores/FairsStore";

export const OverlayAddresses = observer(() => {
  const breadCrumbs = useAddressesContent();

  const [hideLoader, setHideLoader] = useState(false);

  const isReady = addressesStore.instanceLoadable.getLoadStore && fairsStore.instanceLoadable.getLoadStore;
  console.log("render OverlayAddresses", hideLoader);

  useEffect(() => {
    addressesStore.instanceLoadable.initReaction();
    fairsStore.instanceLoadable.initReaction();
    return () => {
      addressesStore.instanceLoadable.destroy();
      fairsStore.instanceLoadable.destroy();
    };
  }, []);

  return (
    <PagesBox>
      {isReady && (
        <>
          <PagesHeader
            searcherStore={addressesSearcherStore}
            sort={{
              whoSort: [
                { name: "NAME", name_field: "name" },
                { name: "CITY", name_field: "city" },
                { name: "ID", name_field: "id" },
              ],
              arraySort: addressesSearcherStore.filterList,
              returnSort: (sorted, sortFn) => {
                breadCrumbs.sortFn = sortFn;
                breadCrumbs.setItems<Address>(sorted as Address[]);
              },
            }}
          >
            <TematicalColorButton
              disabled={!addressesContentState.PERMISSIONS_ADDRESSES["add"]}
              icon={<PlusIcon />}
              onClick={() => {
                addressesContentState.setCurrentAddress();
                addressesContentState.helper("add");
              }}
            >
              Добавить адрес
            </TematicalColorButton>
          </PagesHeader>
          <PagesBody>
            <BreadCrumbs breadCrumbs={breadCrumbs} />
            {breadCrumbs.currentItems.length ? (
              <div className={styles.list}>
                <List />
              </div>
            ) : (
              <NotFound />
            )}
            <BreadCrumbs breadCrumbs={breadCrumbs} />
            <FormAddress />
          </PagesBody>
        </>
      )}
      {!hideLoader && (
        <DefaultLoader elementIsReady={isReady} callBackEndAnimation={() => setHideLoader(true)} />
      )}
    </PagesBox>
  );
});
