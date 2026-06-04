import { observer } from "mobx-react-lite";
import { AddressComponent } from "./AddressComponent/AddressComponent";
import { useAddressesContent } from "@/hooks/Addresses/useAddressesContent";

export const List = observer(() => {
  const breadCrumbs = useAddressesContent();
  return breadCrumbs.currentItems.map((address) => {
    return <AddressComponent address={address} key={address.id} />;
  });
});
