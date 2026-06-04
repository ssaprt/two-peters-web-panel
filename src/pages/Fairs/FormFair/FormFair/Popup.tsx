import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import { OverlayForNodeContent } from "@/components/modals/OverlayForNodeContent/OverlayForNodeContent";
import { DefaultScrollBarScroll } from "@/components/scrollbar/DefaultScrollBarScroll/DefaultScrollBarScroll";
import { useOperationModalForFairs } from "@/hooks/useOperationModal/useOperationModalForFairs";
import { fairsContentState } from "@/stores/ComponentsState/FairsContentState";
import { EachTag, formFairStore } from "@/stores/FormFair";
import { CloseCircleOutlined } from "@ant-design/icons";
import { observer } from "mobx-react-lite";
import React from "react";
import styles from "./FormFair.module.css";

interface Props {
  img: string;
}

export const Popup = observer(({ img }: Props) => {
  const { modalData, utilsData } = useOperationModalForFairs(fairsContentState.modalPreview);
  const createTagElement = (tag: EachTag) => {
    const commonProps = {
      className: styles.tagPreview,
      key: tag.id + "-" + tag.position,
      children: tag.text,
    };

    switch (true) {
      case ["h1", "h2", "h3", "p", "span", "b", "i", "space"].includes(tag.name):
        return React.createElement(tag.name, commonProps);

      case ["a", "tel"].includes(tag.name):
        return (
          <a
            data-tooltip={tag.href}
            key={tag.id + "-" + tag.position}
            href={tag.name === "tel" ? "tel:" : "" + tag.href}
            className={`${styles.tagPreview} ${styles.tagPreviewA}`}
          >
            {tag.text}
          </a>
        );

      case tag.name === "space":
        return (
          <div
            key={tag.id + "-" + tag.position}
            className={`${styles.tagPreview} ${styles.spacePreview}`}
          ></div>
        );

      default:
        return React.createElement("div", commonProps);
    }
  };

  return (
    modalData.openModal && (
      <OverlayForNodeContent
        style={{
          width: fairsContentState.INFO === "preview" ? "94%" : "auto",
          maxWidth: fairsContentState.INFO === "preview" ? "500px" : "auto",
          height: fairsContentState.INFO === "preview" ? "calc(100% - 140px)" : "auto",
        }}
        utilsData={utilsData}
        modalData={modalData}
      >
        {fairsContentState.INFO === "preview" && (
          <>
            <div className={styles.previewOverlay}>
              <DefaultScrollBarScroll />
              <div className={styles.previewBodyScroll}>
                <h1 className={styles.previewTitle}>{formFairStore.title_article}</h1>
                <div className={styles.previewImgOverlay}>
                  <DefaultObserveImage src_image={img} alt="image" />
                </div>
                <div className={styles.contentPreview}>
                  {formFairStore.tags.map((tag) => createTagElement(tag))}
                </div>
              </div>
            </div>
            <div className={styles.buttonClose}>
              <TematicalColorButton
                icon={<CloseCircleOutlined />}
                onClick={modalData?.isHide}
              ></TematicalColorButton>
            </div>
          </>
        )}
      </OverlayForNodeContent>
    )
  );
});
