import { observer } from "mobx-react-lite";
import styles from "../ContentTourGeneralPage.module.css";
import { TopReference } from "./TopReference";
import { BottomButtons } from "./BottomButtons";
import { OverlayScrollTour } from "@/components/overlays/Tours/OverlayScrollTour/OverlayScrollTour";
import { ScrollBoxTour } from "@/components/overlays/Tours/ScrollBoxTour/ScrollBoxTour";
import { TextAreaWithScrollBar } from "@/components/textarea/TextAreaWithScrollBar/TextAreaWithScrollBar";
import { tourGeneralPage } from "@/stores/TourGeneralPage";
import { ElementImageWithContent } from "../ElementImageWithContent";
import clsx from "clsx";

export const PopupContent = observer(() => {
  return (
    <div className={styles.popupContent}>
      <BottomButtons />
      <OverlayScrollTour>
        <ScrollBoxTour style={{ margin: "0px" }}>
          <div className={styles.overlay}>
            <TopReference />
            <h1 style={{ textAlign: "center" }} className={styles.staticGeneralTitle}>
              винный туризм
            </h1>

            <TextAreaWithScrollBar
              style={{
                height: "200px",
                position: "relative",
              }}
              backValue={(e) => {
                tourGeneralPage.setTitle("textTop", e);
              }}
            >
              {tourGeneralPage.data.textTop}
            </TextAreaWithScrollBar>

            <div className={clsx(styles.sectionImage, styles.doubleSection)}>
              <ElementImageWithContent
                key="1"
                id={1}
                positionInArray={0}
                stringKey="firstPair"
                caption={tourGeneralPage.data.firstPair[0].caption}
                editing={true}
              />
              <ElementImageWithContent
                key="2"
                id={2}
                positionInArray={1}
                stringKey="firstPair"
                caption={tourGeneralPage.data.firstPair[1].caption}
                editing={true}
              />
            </div>

            <TextAreaWithScrollBar
              style={{
                height: "200px",
                position: "relative",
              }}
              backValue={(e) => {
                tourGeneralPage.setTitle("textMiddle", e);
              }}
            >
              {tourGeneralPage.data.textMiddle}
            </TextAreaWithScrollBar>

            <div className={clsx(styles.sectionImage, styles.doubleSection)}>
              <ElementImageWithContent
                key="3"
                id={3}
                positionInArray={0}
                stringKey="secondPair"
                caption={tourGeneralPage.data.secondPair[0].caption}
                editing={true}
              />
              <ElementImageWithContent
                key="4"
                id={4}
                positionInArray={1}
                stringKey="secondPair"
                caption={tourGeneralPage.data.secondPair[1].caption}
                editing={true}
              />
            </div>

            <TextAreaWithScrollBar
              style={{
                height: "200px",
                position: "relative",
              }}
              backValue={(e) => {
                tourGeneralPage.setTitle("textBottom", e);
              }}
            >
              {tourGeneralPage.data.textBottom}
            </TextAreaWithScrollBar>

            <ElementImageWithContent key="5" id={5} stringKey="finalImage" editing={true} />
          </div>
        </ScrollBoxTour>
      </OverlayScrollTour>
    </div>
  );
});
