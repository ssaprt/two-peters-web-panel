import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { BreadCrumbs } from "@/components/breadcrumbs/BreadCrumbs";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { PagesBody } from "@/components/overlays/OverlayPages/PagesBody";
import { PagesBox } from "@/components/overlays/OverlayPages/PagesBox";
import { PagesHeader } from "@/components/overlays/OverlayPages/PagesHeader";
import { useAddressesContent } from "@/hooks/Addresses/useAddressesContent";
import { Address, addressesStore } from "@/stores/AddressesStore";
import { addressesContentState } from "@/stores/ComponentsState/AddressesContentState";
import { fairsStore } from "@/stores/FairsStore";
import { useGetReviewsTreeQuery } from "@/stores/redux/api/reviewsApi";
import { addressesSearcherStore } from "@/stores/SearcherStore";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import { FormAddress } from "./AddressComponent/FormAddress/FormAddress";
import styles from "./AddressesContent.module.css";
import { List } from "./List";

export const OverlayAddresses = observer(() => {
  const breadCrumbs = useAddressesContent();
  const { data } = useGetReviewsTreeQuery(
    { entityType: "address" },
    {
      pollingInterval: 60000,
    },
  );

  useEffect(() => {
    if (data?.reviews) {
      addressesStore.setReviews(data.reviews);
    }
  }, [data]);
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
                { name: "FAIRS", name_field: "fairs_ids" },
                { name: "REVIEWS", name_field: "reviews" },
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
