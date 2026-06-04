import { observer } from "mobx-react-lite";
import styles from "./ContentTourGeneralPage.module.css";
import { tourGeneralPage } from "@/stores/TourGeneralPage";
import clsx from "clsx";
import { ElementImageWithContent } from "./ElementImageWithContent";

export const BodyContent = observer(() => {
  return (
    <div className={styles.overlay}>
      <h1 className={styles.staticGeneralTitle}>винный туризм</h1>

      <span className={styles.sectionDescription}>{tourGeneralPage.data.textTop}</span>

      <div className={clsx(styles.sectionImage, styles.doubleSection)}>
        <ElementImageWithContent
          key="1"
          id={1}
          positionInArray={0}
          stringKey="firstPair"
          caption={tourGeneralPage.data.firstPair[0].caption}
        />
        <ElementImageWithContent
          key="2"
          id={2}
          positionInArray={1}
          stringKey="firstPair"
          caption={tourGeneralPage.data.firstPair[1].caption}
        />
      </div>

      <span className={styles.sectionDescription}>{tourGeneralPage.data.textMiddle}</span>

      <div className={clsx(styles.sectionImage, styles.doubleSection)}>
        <ElementImageWithContent
          key="3"
          id={3}
          positionInArray={0}
          stringKey="secondPair"
          caption={tourGeneralPage.data.secondPair[0].caption}
        />
        <ElementImageWithContent
          key="4"
          id={4}
          positionInArray={1}
          stringKey="secondPair"
          caption={tourGeneralPage.data.secondPair[1].caption}
        />
      </div>

      <span className={styles.sectionDescription}>{tourGeneralPage.data.textBottom}</span>

      <div className={styles.sectionImage}>
        <ElementImageWithContent key="5" id={5} stringKey="finalImage" />
      </div>
    </div>
  );
});
