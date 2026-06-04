import UploadIcon from "@/assets/icons/common/download.svg?react";
import ReturnIcon from "@/assets/icons/common/return.svg?react";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import { videoPagesStore } from "@/stores/VideoPages";
import { observer } from "mobx-react-lite";
import styles from "./Content.module.css";

export const Body = observer(
  ({
    file,
    preview,
    clear,
    change,
  }: {
    file: File | null;
    preview: string | null;
    clear: () => void;
    change: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }) => {
    return (
      <div className={styles.body}>
        <DefaultObserveImage
          key={`${videoPagesStore.src}-${preview || "no-preview"}`}
          src_image={preview || videoPagesStore.src}
        />
        <div className={styles.changeButtons}>
          {videoPagesStore.getStatusEdit &&
            (file ? (
              <TematicalColorButton onClick={clear} icon={<ReturnIcon />}>
                Вернуть
              </TematicalColorButton>
            ) : (
              <TematicalColorButton icon={<UploadIcon />}>
                <input
                  id={"file-page"}
                  onChange={change}
                  type="file"
                  hidden
                  accept="video/webp, video/mp4, video/ogg"
                />
                <label htmlFor="file-page">Выбрать новое видео</label>
              </TematicalColorButton>
            ))}
        </div>
      </div>
    );
  },
);
