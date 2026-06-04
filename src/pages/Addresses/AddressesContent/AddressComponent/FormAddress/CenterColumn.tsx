import { observer } from "mobx-react-lite";
import styles from "./FormAddress.module.css";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import DownloadIcon from "@/assets/icons/common/download.svg?react";
import BackIcon from "@/assets/icons/common/return.svg?react";
import { AddressesStore } from "@/stores/AddressesStore";
import { useRef } from "react";
import { DefaultSwitch } from "@/components/switch/DefaultSwitch/DefaultSwitch";
import { useFormContext, useWatch } from "react-hook-form";
import { DefaultScrollBarScroll } from "@/components/scrollbar/DefaultScrollBarScroll/DefaultScrollBarScroll";

interface CenterColumnProps {
  file: File | null;
  changeFile: (e: React.ChangeEvent<HTMLInputElement> | File | null) => void;
  clear: () => void;
  preview: string | null;
}

export const CenterColumn = observer(({ file, changeFile, clear, preview }: CenterColumnProps) => {
  const { control, setValue } = useFormContext();
  // Получаем только необходимые поля одним вызовом
  const img_address = useWatch({ control, name: "img_address" });
  const id = useWatch({ control, name: "id" });
  const general = useWatch({ control, name: "general" });
  const active = useWatch({ control, name: "active" });

  const inputRef = useRef<HTMLInputElement | null>(null);

  const image = preview
    ? preview
    : img_address
      ? `${AddressesStore.path}${id}/${img_address}`
      : AddressesStore.defaultImage;
  return (
    <div className={styles.center}>
      <div className={styles.scroll}>
        <span className={styles.generalTitle}>Фото адреса</span>
        <div className={styles.section}>
          <div className={styles.overlayImgBlock}>
            <DefaultObserveImage src_image={image} alt="image" />
          </div>
        </div>

        <div className={styles.section}>
          <span>Управление фото</span>
          <input
            ref={inputRef}
            type="file"
            accept="image/webp"
            onChange={changeFile}
            hidden
            id="change-new-img"
          />
          {!file && (
            <label htmlFor="change-new-img">
              <DownloadIcon /> Загрузить новое фото
            </label>
          )}

          {file && (
            <label
              onClick={() => {
                clear();
                setValue("img_file", null);
                if (inputRef.current) {
                  inputRef.current.value = "";
                }
              }}
            >
              <BackIcon /> Вернуть изначальное фото
            </label>
          )}
        </div>

        <DefaultReference style={{ width: "100%" }} title="Информация">
          <span>Загружать можно фото только в формате WEBP</span>
        </DefaultReference>

        <div className={`${styles.section} ${styles.inline}`}>
          <span>Главное здание</span>
          <DefaultSwitch
            switchTriggerValue={general === 1}
            returnValueFn={(e) => setValue("general", e ? 1 : 0)}
          />
        </div>
        <div className={`${styles.section} ${styles.inline}`}>
          <span>Видимость на сайте</span>
          <DefaultSwitch
            switchTriggerValue={active === 1}
            returnValueFn={(e) => setValue("active", e ? 1 : 0)}
          />
        </div>
      </div>
      <DefaultScrollBarScroll />
    </div>
  );
});
