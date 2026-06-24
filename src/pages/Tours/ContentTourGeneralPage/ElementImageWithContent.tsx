import IconReturn from "@/assets/icons/common/return.svg?react";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import { TextAreaWithScrollBar } from "@/components/textarea/TextAreaWithScrollBar/TextAreaWithScrollBar";
import { useImagePreview } from "@/hooks/useImagePreview";
import { tourGeneralPage } from "@/stores/TourGeneralPage";
import { DownloadOutlined } from "@ant-design/icons";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import styles from "./ContentTourGeneralPage.module.css";

interface Props {
  id: number;

  stringKey: "firstPair" | "secondPair" | "finalImage";
  caption?: string;
  positionInArray?: number;
  editing?: boolean;
}

export const ElementImageWithContent = observer(
  ({ id, stringKey, caption, positionInArray, editing }: Props) => {
    const { file, preview, change, clear } = useImagePreview();

    const src = preview
      ? preview
      : `${tourGeneralPage.PATH}${id}/${tourGeneralPage.getImage(stringKey, positionInArray)}`;

    useEffect(() => {
      console.log("FILE IN COMPONENT:", file);
      tourGeneralPage.updateImage(id, file);
    }, [file]);

    return (
      <div className={styles.overlayElement}>
        <DefaultObserveImage src_image={src} alt="" />

        {editing && (
          <div className={styles.divChangerImage}>
            {preview ? (
              <TematicalColorButton onClick={() => clear()} icon={<IconReturn />}>
                Вернуть изначальное фото
              </TematicalColorButton>
            ) : (
              <TematicalColorButton icon={<DownloadOutlined />}>
                <input
                  id={`${id}`}
                  type="file"
                  accept="image/png, image/webp, image/jpeg"
                  onChange={(e) => change(e)}
                  hidden
                />
                <label htmlFor={`${id}`}>Выбрать новое фото</label>
              </TematicalColorButton>
            )}
          </div>
        )}
        {caption && (
          <div className={styles.divCaption}>
            {editing ? (
              <TextAreaWithScrollBar
                backValue={(e) => tourGeneralPage.setCaption(stringKey, positionInArray!, e)}
              >
                {caption}
              </TextAreaWithScrollBar>
            ) : (
              <span className={styles.caption}>{caption}</span>
            )}
          </div>
        )}
      </div>
    );
  },
);
