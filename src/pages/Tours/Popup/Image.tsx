import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import styles from "./Popup.module.css";
import { ToursStore } from "@/stores/ToursStore";
import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import TrashIcon from "@/assets/icons/common/trash.svg?react";
import React, { useRef } from "react";
import { useFirstMounted } from "@/hooks/Utils/useFirstMounted";

interface ImageProps {
  image: {
    id: string;
    serverPath?: string;
    file?: File | null;
    //eslint-disable-next-line
    preview?: any;
  };
  mounted: boolean;
}

export const Image = ({ image, mounted }: ImageProps) => {
  const refImage = useRef<HTMLDivElement>(null);
  const isMounted = useFirstMounted();
  const isMountedAndMounted = !isMounted && mounted;
  console.log(image);

  const src = image.preview
    ? image.preview
    : `${ToursStore.PATH_TO_IMAGES}${tourContentState.tour.id}/${image.serverPath}`;

  const handleDelete = () => {
    const el = refImage.current as HTMLDivElement;
    if (el) {
      el.style.height = el.scrollHeight + "px";
      requestAnimationFrame(() => {
        el.classList.add(styles.del);
      });
    }
  };

  const endAnim = (e: React.AnimationEvent) => {
    if (e.animationName.includes("forDelete")) {
      tourContentState.deleteImage(image.id);
    }
  };

  if (!src) return null;

  return (
    <div
      ref={refImage}
      onAnimationEnd={endAnim}
      className={`${styles.image} ${isMountedAndMounted ? styles.isShow : ""}`}
    >
      <CancelButton onClick={handleDelete} icon={<TrashIcon />} />
      <DefaultObserveImage src_image={src} alt="" />
    </div>
  );
};
