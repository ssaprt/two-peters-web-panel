import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { observer } from "mobx-react-lite";
import { createPortal } from "react-dom";
import styles from "./ListNewTags.module.css";

interface ListNewTagsProps {
  openTrigger: boolean;
  selectedTag: (tagName: string) => void;
}

export const ListNewTags = observer(({ openTrigger, selectedTag }: ListNewTagsProps) => {
  if (!openTrigger) return null;
  return createPortal(
    <div className={`${styles.overlayList} ${styles[openTrigger ? "open" : ""]}`}>
      <div className={styles.list}>
        <span className={styles.title}>Заголовки</span>
        <TematicalColorButton onClick={() => selectedTag("h1")}>Заголовок 1</TematicalColorButton>
        <TematicalColorButton onClick={() => selectedTag("h2")}>Заголовок 2</TematicalColorButton>
        <TematicalColorButton onClick={() => selectedTag("h3")}>Заголовок 3</TematicalColorButton>
      </div>
      <div className={styles.list}>
        <span className={styles.title}>Текст</span>
        <TematicalColorButton onClick={() => selectedTag("p")}>Параграф</TematicalColorButton>
        <TematicalColorButton onClick={() => selectedTag("span")}>Строка</TematicalColorButton>
        <TematicalColorButton onClick={() => selectedTag("b")}>Жирный текст</TematicalColorButton>
        <TematicalColorButton onClick={() => selectedTag("i")}>Курсивный текст</TematicalColorButton>
      </div>
      <div className={styles.list}>
        <span className={styles.title}>Дополнительно</span>
        <TematicalColorButton onClick={() => selectedTag("a")}>Ссылка</TematicalColorButton>
        <TematicalColorButton onClick={() => selectedTag("tel")}>
          Кнопка вызова телефонного номера
        </TematicalColorButton>
        <TematicalColorButton onClick={() => selectedTag("space")}>Перенос строки</TematicalColorButton>
      </div>
      <CancelButton onClick={() => selectedTag("")}>Закрыть</CancelButton>
    </div>,
    document.body,
  );
});
