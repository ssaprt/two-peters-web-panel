import DownloadIcon from "@/assets/icons/common/download.svg?react";
import BackIcon from "@/assets/icons/common/return.svg?react";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import { Date as DateComponent } from "@/components/input/Date/Date";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { DefaultScrollBar } from "@/components/scrollbar/DefaultScrollBar/DefaultScrollBar";
import { DefaultSwitch } from "@/components/switch/DefaultSwitch/DefaultSwitch";
import { TextAreaWithScrollBar } from "@/components/textarea/TextAreaWithScrollBar/TextAreaWithScrollBar";
import { formFairStore } from "@/stores/FormFair";
import { observer } from "mobx-react-lite";
import { useRef } from "react";
import styles from "./FormFair.module.css";

interface LeftColumnProps {
  file: File | null;
  img: string;
  changeFile: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleClear: () => void;
}

export const LeftColumn = observer(({ file, img, changeFile, handleClear }: LeftColumnProps) => {
  const defaultValueTitle = useRef<string>(formFairStore.title_article);
  console.log(defaultValueTitle);

  return (
    <div className={styles.left}>
      <div className={styles.scrollLeft}>
        <div className={styles.section}>
          <span>Название события</span>
          <TextAreaWithScrollBar backValue={(e) => formFairStore.setAnyField({ title_article: e })}>
            {defaultValueTitle.current}
          </TextAreaWithScrollBar>
        </div>

        <div className={styles.section}>
          <span>Фото \ видео события</span>
          <DefaultReference title="Информация">
            <span>
              Загружать можно видео и фото любого разрешения экрана, но вы должны понимать последствия, как
              это будет влиять на визуальную составляющую.
            </span>
            <span>
              Рекомендуется загружать видео и фото, где ширина и высота похожи на размеры экрана
              пк\ноутбука\картины. Разрешенные форматы: WEBP, PNG, MP4
            </span>
          </DefaultReference>
          <div className={styles.overlayImgBlock}>
            <DefaultObserveImage src_image={img} alt="image" />
          </div>
        </div>

        <div className={styles.section}>
          <span>Управление видео\фото</span>
          <input
            type="file"
            accept="image/png, image/webp, video/mp4"
            onChange={changeFile}
            hidden
            id="change-new-img"
          />
          {!file && (
            <TematicalColorButton icon={<DownloadIcon />}>
              <label htmlFor="change-new-img">Загрузить новое фото \ видео</label>
            </TematicalColorButton>
          )}

          {file && (
            <TematicalColorButton onClick={() => handleClear()} icon={<BackIcon />}>
              Вернуть изначальное фото
            </TematicalColorButton>
          )}
        </div>

        <div className={styles.section}>
          <span>Дата начала</span>
          <DateComponent
            date={formFairStore.date_start}
            onChange={(e) => formFairStore.setAnyField({ date_start: e })}
          />
        </div>
        <div className={styles.section}>
          <span>Дата окончания</span>
          <DateComponent
            date={formFairStore.date_end}
            onChange={(e) => formFairStore.setAnyField({ date_end: e })}
          />
        </div>

        <div className={`${styles.section} ${styles.inline}`}>
          <span>Видимость на сайте</span>
          <DefaultSwitch
            switchTriggerValue={formFairStore.active === 1}
            returnValueFn={(e) => formFairStore.setAnyField({ active: e ? 1 : 0 })}
          />
        </div>
      </div>

      <DefaultScrollBar scrollBar={{ positionMode: "over" }} />
    </div>
  );
});
