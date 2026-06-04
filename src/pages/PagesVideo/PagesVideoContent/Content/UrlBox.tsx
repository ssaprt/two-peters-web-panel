import { observer } from "mobx-react-lite";
import clsx from "clsx";
import styles from "./Content.module.css";
import IconHome from "@/assets/icons/common/home.svg?react";
import IconEdit from "@/assets/icons/common/edit.svg?react";
import IconAccepnt from "@/assets/icons/pages/agree.svg?react";
import IconCancel from "@/assets/icons/common/close.svg?react";
import { videoPagesStore } from "@/stores/VideoPages";

export const UrlBox = observer(({ file, clear }: { file: File | null; clear: () => void }) => {
  const cls = videoPagesStore.methodView === "smart" ? styles.smart : "";
  return (
    <div className={clsx(styles.urlBox, cls)}>
      <IconHome className={styles.iconTop} style={{ pointerEvents: "none" }} />
      <span className={clsx(styles.url, cls)}>
        <span className={clsx(styles.protocol, cls)}>https://</span>
        <span className={clsx(styles.domain, cls)}>two-peters</span>
        <span className={clsx(styles.domainZone, cls)}>.ru</span>
        <span className={clsx(styles.page, cls)}>/{videoPagesStore.selectedPage?.title}</span>
      </span>
      {videoPagesStore.getStatusEdit ? (
        <>
          <IconAccepnt
            className={clsx(styles.iconTop, styles.save)}
            data-tooltip="Сохранить"
            onClick={() => videoPagesStore.save(file, clear)}
          />
          <IconCancel
            className={clsx(styles.iconTop, styles.cancel)}
            data-tooltip="Отменить"
            onClick={() => {
              videoPagesStore.setEdit = false;
              clear();
            }}
          />
        </>
      ) : (
        <IconEdit
          className={clsx(styles.iconTop, styles.edit)}
          data-tooltip="Редактировать"
          onClick={() => {
            videoPagesStore.setEdit = true;
          }}
        />
      )}
    </div>
  );
});
