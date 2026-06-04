import { Carousel } from "@/components/image/Carousel/Carousel";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import { ToursStore } from "@/stores/ToursStore";
import { observer } from "mobx-react-lite";
import styles from "../Content.module.css";

interface ImagesProps {
  images: string[];
  id: string;
}

export const Images = observer(({ images, id }: ImagesProps) => {
  return (
    <div className={styles.images}>
      <Carousel>
        {images.map((image) => (
          <DefaultObserveImage
            preview={false}
            key={image}
            src_image={`${ToursStore.PATH_TO_IMAGES}${id}/${image}`}
          />
        ))}
      </Carousel>
    </div>
  );
});
