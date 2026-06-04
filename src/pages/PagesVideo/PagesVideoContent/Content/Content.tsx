import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import { videoPagesStore } from "@/stores/VideoPages";
import { observer } from "mobx-react-lite";
import styles from "./Content.module.css";

import clsx from "clsx";

import { useImagePreview } from "@/hooks/useImagePreview";
import { useEffect } from "react";

import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { Body } from "./Body";
import { UrlBox } from "./UrlBox";

export const Content = observer(() => {
  const { file, preview, clear, change } = useImagePreview();
  const cls = videoPagesStore.methodView === "smart" ? styles.smart : "";

  useEffect(() => {
    clear();

    if (videoPagesStore.getStatusEdit) videoPagesStore.setEdit = false;

    return () => {
      clear();
    };
  }, [videoPagesStore.selectedPage]);

  useEffect(() => {
    clear();
    if (videoPagesStore.getStatusEdit) videoPagesStore.setEdit = false;
  }, [videoPagesStore.methodView]);

  return videoPagesStore.pages.length > 0 ? (
    <div className={styles.contentOverlay}>
      <div className={clsx(styles.frame, cls)}>
        <UrlBox file={file} clear={clear} />
        <Body file={file} preview={preview} clear={clear} change={change} />
        {videoPagesStore.getLoadingSaveData && <DefaultLoader elementIsReady={false} />}
      </div>
    </div>
  ) : (
    <NotFound title="Видео страниц не найдены" />
  );
});
