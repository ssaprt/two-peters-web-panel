import { observer } from "mobx-react-lite";
import styles from "./Popup.module.css";
import { ImageGallery } from "./ImageGallery";
import { TourItems } from "./TourItems";
import { useFirstMounted } from "@/hooks/Utils/useFirstMounted";
import { AdditionalInfo } from "./AdditionalInfo";
import { Last } from "./Last";

export const FormTour = observer(() => {
  const mounted = useFirstMounted();

  return (
    <div className={styles.form}>
      <div className={styles.left}>
        <ImageGallery mounted={mounted} />
      </div>

      <div className={styles.centerContent}>
        <TourItems mounted={mounted} />
        <AdditionalInfo mounted={mounted} />
      </div>

      <div className={styles.left}>
        <Last />
      </div>
    </div>
  );
});
