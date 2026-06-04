import { Award } from "@/stores/AwardsStore";
import styles from "./AwardsList.module.css";
import { AwardComponent } from "./Award";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { DefaultScrollBar } from "@/components/scrollbar/DefaultScrollBar/DefaultScrollBar";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { useEffect, useMemo, useState } from "react";
import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { AwardProps, editAndAddProductStore } from "@/stores/EditAndAddProductStore";
import EmptyIcon from "@/assets/icons/common/empty-awards.svg?react";

interface Props {
  awards: Award[];
  productId: number;
}

export const AwardsList = ({ awards, productId }: Props) => {
  const [awardsList, setAwardsList] = useState<AwardProps[]>(
    awards.map((award) => ({ award, file_image_award: null }))
  );

  const handleAwardChange = (id: number, updatedAward: Partial<Award>) => {
    console.log(updatedAward);

    setAwardsList((prev) =>
      prev.map((item) =>
        item.award.id === id
          ? {
              ...item,
              award: { ...item.award, ...updatedAward },
            }
          : item
      )
    );
  };

  const handleImageChange = (id: number, file: File | null) => {
    setAwardsList((prev) =>
      prev.map((item) => (item.award.id === id ? { ...item, file_image_award: file } : item))
    );
  };

  useEffect(() => {
    editAndAddProductStore.syncAwards(awardsList);
  }, [awardsList]);

  function addEmptyAward(): void {
    setAwardsList((prev) => [
      {
        award: { id: Date.now(), name: "", image_award: "", fair_id: 0, wine_id: productId },
        file_image_award: null,
        new_award: true,
      },
      ...prev,
    ]);
  }

  const deleteAward = (id: number): void => {
    setAwardsList((prev) => prev.filter((award) => award.award.id !== id));
  };

  const scroller = useMemo(
    () => (
      <DefaultScrollBar
        sizeHeight={94}
        scrollBar={{
          width: 6,
          positionMode: "over",
        }}
        track={{
          style: {
            borderRadius: "8px",
            backgroundColor: "rgba(255, 255, 255, 0.15)",
          },
        }}
        thumb={{
          width: 4,
          style: {
            borderRadius: "8px",
            backgroundColor: "rgba(255, 255, 255, .2)",
          },
          boxShadowOnHover: "none",
        }}
      />
    ),
    [awardsList]
  );

  return (
    <>
      <SaveButton onClick={addEmptyAward} style={{ width: "fit-content", margin: "7px 2px" }} type="button">
        <PlusIcon />
      </SaveButton>
      <div className={styles.list}>
        <DefaultReference
          title="Информация"
          style={{
            width: "100%",
            margin: "2px 0px",
          }}
        >
          Добавляйте\Удаляйте\Редактируйте награды. Любые изменения будут применены только после нажатия
          "Сохранить". При нажатии кнопки "Отмена" - все изменения будут отменены.
        </DefaultReference>
        <div className={styles.overlayScroll}>
          <div className={styles.scrollList}>
            {awardsList.length > 0 ? (
              awardsList.map((award, i) => (
                <AwardComponent
                  onImageChange={handleImageChange}
                  onAwardChange={handleAwardChange}
                  forTransition={awardsList.length - i}
                  key={award.award.id}
                  deleteAward={deleteAward}
                  award={award}
                  newAward={award.new_award}
                />
              ))
            ) : (
              <>
                <DefaultReference
                  title="Награды"
                  style={{
                    width: "100%",
                    margin: "2px 0px",
                  }}
                >
                  Награды отсутствуют
                </DefaultReference>
                <EmptyIcon className={styles.empty} />
              </>
            )}
          </div>
          {scroller}
        </div>
      </div>
    </>
  );
};
