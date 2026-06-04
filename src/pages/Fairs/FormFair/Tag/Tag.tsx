import { EachTag, formFairStore } from "@/stores/FormFair";
import { CloseCircleFilled } from "@ant-design/icons";
import { observer } from "mobx-react-lite";
import React, { useLayoutEffect, useRef } from "react";
import styles from "./Tag.module.css";

interface TagProps {
  tag: EachTag;
  index: number;
}

const getName = (name: string) => {
  const match: { [key: string]: string } = {
    h1: "заголовок 1",
    h2: "заголовок 2",
    h3: "заголовок 3",
    p: "параграф",
    span: "строка",
    b: "жирный текст",
    i: "курсивный текст",
    space: "перенос строки",
  };

  return match[name];
};

export const Tag = observer(({ tag, index }: TagProps) => {
  const elementRef = useRef<HTMLElement>(null);
  const hrefRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const telRef = useRef<HTMLSpanElement>(null);
  const telTextRef = useRef<HTMLSpanElement>(null);
  const refOverlay = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    if (el.textContent !== tag.text) {
      el.textContent = tag.text;
    }
  }, [tag.text]);

  useLayoutEffect(() => {
    if (hrefRef.current && hrefRef.current.textContent !== tag.href) {
      hrefRef.current.textContent = tag.href;
    }

    if (textRef.current && textRef.current.textContent !== tag.text) {
      textRef.current.textContent = tag.text;
    }

    if (telRef.current && telRef.current.textContent !== tag.href) {
      telRef.current.textContent = tag.href;
    }

    if (telTextRef.current && telTextRef.current.textContent !== tag.text) {
      telTextRef.current.textContent = tag.text;
    }
  }, [tag.href, tag.text]);

  const handleDragStart = (e: React.DragEvent) => {
    e.stopPropagation();
    e.dataTransfer.setData("index", index.toString());
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();

    const fromIndex = Number(e.dataTransfer.getData("index"));
    let toIndex = index;

    if (formFairStore.dragPosition === "bottom") {
      toIndex = index + 1;
    }

    formFairStore.clearDragIndicator();

    if (fromIndex === toIndex) return;

    formFairStore.moveTag(fromIndex, toIndex);
  };

  const handleDragLeave = () => {
    formFairStore.clearDragIndicator();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();

    const rect = refOverlay.current?.getBoundingClientRect();
    if (!rect) return;

    const offset = e.clientY - rect.top;
    const middle = rect.height / 2;

    const position = offset < middle ? "top" : "bottom";

    formFairStore.setDragIndicator(index, position);
  };

  const handleTextInput = (e: React.FormEvent<HTMLElement>) => {
    const value = e.currentTarget.textContent || "";
    formFairStore.updateTagField(tag.id, "text", value);
  };

  const handleHrefInput = (e: React.FormEvent<HTMLElement>) => {
    const value = e.currentTarget.textContent || "";
    formFairStore.updateTagField(tag.id, "href", value);
  };

  const handleTextTelInput = (e: React.FormEvent<HTMLElement>) => {
    const value = e.currentTarget.textContent || "";
    formFairStore.updateTagField(tag.id, "text", value);
  };

  const handleTelInput = (e: React.FormEvent<HTMLElement>) => {
    const value = e.currentTarget.textContent || "";
    formFairStore.updateTagField(tag.id, "href", value);
  };

  const handleFocusEl = () => {
    if (refOverlay.current) {
      refOverlay.current.classList.add(styles.active);
    }
  };

  const handleBlurEl = () => {
    if (refOverlay.current) {
      refOverlay.current.classList.remove(styles.active);
    }
  };

  const createTagElement = () => {
    const commonProps = {
      ref: elementRef,
      className: styles.tag,
      contentEditable: true,
      suppressContentEditableWarning: true,
      onInput: handleTextInput,
      onFocus: handleFocusEl,
      onBlur: handleBlurEl,
      "data-name": getName(tag.name),
    };

    switch (true) {
      case ["h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "b", "i"].includes(tag.name):
        return React.createElement(tag.name, commonProps);

      case tag.name === "a":
        return (
          <a className={`${styles.tag} ${styles.tagA}`} data-name="ссылка">
            <div className={styles.hrefWrapper}>
              <p>Ссылка(скрыто):</p>
              <span
                ref={hrefRef}
                contentEditable
                suppressContentEditableWarning
                className={styles.href}
                onInput={handleHrefInput}
                onFocus={handleFocusEl}
                onBlur={handleBlurEl}
              />
            </div>

            <div className={styles.hrefWrapper}>
              <p>Видимый текст:</p>
              <span
                ref={textRef}
                contentEditable
                suppressContentEditableWarning
                className={styles.linkText}
                onInput={handleTextInput}
                onFocus={handleFocusEl}
                onBlur={handleBlurEl}
              />
            </div>
          </a>
        );

      case tag.name === "tel":
        return (
          <a className={`${styles.tag} ${styles.tagTel}`} data-name="кнопка вызова">
            <div className={styles.hrefWrapper}>
              <p>Номер телефона(скрыто):</p>
              <span
                ref={telRef}
                contentEditable
                suppressContentEditableWarning
                className={styles.href}
                onInput={handleTelInput}
                onFocus={handleFocusEl}
                onBlur={handleBlurEl}
              />
            </div>

            <div className={styles.hrefWrapper}>
              <p>Видимый текст кнопки вызова:</p>
              <span
                ref={telTextRef}
                contentEditable
                suppressContentEditableWarning
                className={styles.linkText}
                onInput={handleTextTelInput}
                onFocus={handleFocusEl}
                onBlur={handleBlurEl}
              />
            </div>
          </a>
        );

      case tag.name === "space":
        return <div className={`${styles.tag} ${styles.space}`}>перенос строки</div>;

      default:
        return React.createElement("div", commonProps);
    }
  };

  return (
    <div
      ref={refOverlay}
      className={`${styles.tagOverlay}
  ${formFairStore.dragOverIndex === index && formFairStore.dragPosition === "top" ? styles.insertTop : ""}
  ${
    formFairStore.dragOverIndex === index && formFairStore.dragPosition === "bottom"
      ? styles.insertBottom
      : ""
  }`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      {/* drag handle */}
      <div draggable contentEditable={false} className={styles.drag} onDragStart={handleDragStart} />

      {createTagElement()}

      <CloseCircleFilled
        className={styles.svg}
        onClick={() => {
          formFairStore.removeTag(tag.id);
        }}
      />
    </div>
  );
});
