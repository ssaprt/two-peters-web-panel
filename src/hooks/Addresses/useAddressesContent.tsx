import { Address, addressesStore } from "@/stores/AddressesStore";
import { addressesSearcherStore } from "@/stores/SearcherStore";
import { useEffect } from "react";
import { useBreadCrumbsAddresses } from "../BreadCrumbs/useBreadcrumbsAddresses";

export const useAddressesContent = () => {
  // инициализация хлебных крошек
  const breadCrumbs = useBreadCrumbsAddresses();
  const { filterList } = addressesSearcherStore;

  useEffect(() => {
    breadCrumbs.setItems<Address>(filterList);
    //eslint-disable-next-line
    breadCrumbs.setItemsPerPage = 12;
  }, [filterList, breadCrumbs.setItems, addressesStore.addresses.length]);

  return breadCrumbs;
};
