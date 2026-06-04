import { observer } from "mobx-react-lite";
import styles from "./AwardsList.module.css";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import DeleteIcon from "@/assets/icons/common/delete.svg?react";
import { InputAndLabelTextBox } from "@/components/input/InputAndLabelTextBox/InputAndLabelTextBox";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { Select } from "@/components/select/Select/Select";
import { Award } from "@/stores/AwardsStore";
import { fairsStore } from "@/stores/FairsStore";
import { useEffect, useState } from "react";

interface AwardArticleProps {
  handleDeleteAward: () => void;
  //eslint-disable-next-line
  award: any;
  preview: string | null;
  change: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAwardChange: (id: number, updatedAward: Partial<Award>) => void;
  awardImg: string;
  handleClear: () => void;
}

export const AwardArticle = observer(
  ({
    award,
    handleDeleteAward,
    preview,
    change,
    onAwardChange,
    awardImg,
    handleClear,
  }: AwardArticleProps) => {
    const [isAward, setIsAward] = useState(false);
    useEffect(() => {
      if (!isAward) {
        setIsAward(true);
        onAwardChange(award.award.id, { fair_id: 1 as number });
      }
    }, [isAward]);

    return (
      <div className={styles.award}>
        <CancelButton type="button" onClick={handleDeleteAward}>
          <DeleteIcon />
        </CancelButton>

        <div className={styles.section}>
          <span className={styles.title}>Название награды</span>
          <InputAndLabelTextBox
            idAndForHTML="name"
            labelText={award.award.name}
            props={{
              required: "Название награды не может быть пустым",
              type: "text",
              defaultValue: award.award.name,
              onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
                onAwardChange(award.award.id, { name: e.target.value }),
            }}
          />
        </div>

        <div className={styles.section}>
          <span className={styles.title}>Изображение награды</span>
          <div className={styles.divImg}>
            <DefaultObserveImage alt="award" src_image={awardImg} />
          </div>
          <div className={styles.change}>
            {!preview ? (
              <TematicalColorButton type="button">
                <label htmlFor={`${award.award.id}-award`}>Изменить</label>
                <input
                  type="file"
                  id={`${award.award.id}-award`}
                  onChange={change}
                  accept="image/png, image/webp, image/svg+xml"
                  hidden
                />
              </TematicalColorButton>
            ) : (
              <TematicalColorButton type="button" onClick={handleClear}>
                Вернуть изначальное фото
              </TematicalColorButton>
            )}
          </div>
        </div>

        <div className={styles.section}>
          <span className={styles.title}>Связанное Событие</span>
          <Select
            style={{ width: "auto" }}
            listSelect={fairsStore.fairsMap}
            defaultValue={award.award.fair_id !== 0 ? award.award.fair_id : 1}
            valueBack={(value) => onAwardChange(award.award.id, { fair_id: value as number })}
          />
        </div>
      </div>
    );
  },
);
