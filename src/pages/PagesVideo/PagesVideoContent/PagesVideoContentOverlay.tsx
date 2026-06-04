import PcIcon from "@/assets/icons/pages/monitor.svg?react";
import PhoneIcon from "@/assets/icons/pages/smartphone.svg?react";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { PagesBody } from "@/components/overlays/OverlayPages/PagesBody";
import { PagesBox } from "@/components/overlays/OverlayPages/PagesBox";
import { PagesHeader } from "@/components/overlays/OverlayPages/PagesHeader";
import { Select } from "@/components/select/Select/Select";
import { videoPagesContentState } from "@/stores/ComponentsState/VideoPagesContentState";
import { videoPagesStore } from "@/stores/VideoPages";
import clsx from "clsx";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import { Content } from "./Content/Content";
import styles from "./Content/Content.module.css";

export const PagesVideoContentOverlay = observer(() => {
  const [hideLoader, setHideLoader] = useState(false);

  useEffect(() => {
    videoPagesStore.instanceLoadable.initReaction();
    return () => {
      videoPagesStore.instanceLoadable.destroy();
    };
  });

  return (
    <PagesBox>
      {videoPagesStore.instanceLoadable.getLoadStore && (
        <>
          <PagesHeader>
            <div className={styles.overlayHeader}>
              <div className={styles.typeUI}>
                <span>Нажмите на устройство, для которого требуется установить видео:</span>
                <PhoneIcon
                  onClick={() => {
                    videoPagesStore.setMethodView("smart");
                    videoPagesStore.setEdit = false;
                    videoPagesContentState.clearFile();
                  }}
                  className={clsx(styles.svg, videoPagesStore.methodView === "smart" && styles.active)}
                  data-tooltip="Смартфон"
                />
                <PcIcon
                  onClick={() => {
                    videoPagesStore.setMethodView("pc");
                    videoPagesStore.setEdit = false;
                    videoPagesContentState.clearFile();
                  }}
                  className={clsx(styles.svg, videoPagesStore.methodView === "pc" && styles.active)}
                  data-tooltip="Экран ноутбука\компьютера"
                />
              </div>
              <span className={styles.hSpan}>Выберите видео страницу:</span>
              <Select
                valueBack={(e) => videoPagesStore.setSelectedPage(e)}
                style={{ margin: "2px 10px", marginRight: "4px" }}
                defaultValue={videoPagesStore.pages[0].id}
                listSelect={videoPagesStore.selectList}
              />
            </div>
          </PagesHeader>
          <PagesBody>
            <Content />
          </PagesBody>
        </>
      )}
      {!hideLoader && (
        <DefaultLoader
          elementIsReady={videoPagesStore.instanceLoadable.getLoadStore}
          callBackEndAnimation={() => setHideLoader(true)}
        />
      )}
    </PagesBox>
  );
});
