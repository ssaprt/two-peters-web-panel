import { AddressTypes, AddressesStore } from "@/stores/AddressesStore";
import styles from "./AddressComponent.module.css";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";

interface ImageProps {
  address: AddressTypes;
}

export const Image = ({ address }: ImageProps) => {
  const img = address.img_address
    ? `${AddressesStore.path}${address.id}/${address.img_address}?t=${address.cache ?? ""}`
    : AddressesStore.defaultImage;

  return (
    <div className={styles.imgDiv}>
      <DefaultObserveImage src_image={img} alt="" />
    </div>
  );
};
