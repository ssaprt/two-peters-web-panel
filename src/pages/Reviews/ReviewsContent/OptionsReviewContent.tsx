import IconCancel from "@/assets/icons/common/close.svg?react";
import IconEdit from "@/assets/icons/common/edit.svg?react";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { InputAndLabelPasswordBox } from "@/components/input/InputAndLabelPasswordBox/InputAndLabelPasswordBox";
import { InputAndLabelTextBox } from "@/components/input/InputAndLabelTextBox/InputAndLabelTextBox";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { PagesBody } from "@/components/overlays/OverlayPages/PagesBody";
import { PagesBox } from "@/components/overlays/OverlayPages/PagesBox";
import { PagesHeader } from "@/components/overlays/OverlayPages/PagesHeader";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { reviewsOptionsStore } from "@/stores/ReviewsOptionsStore";
import clsx from "clsx";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import styles from "./OptionsReviewContent.module.css";

export const OptionsReviewContent = observer(() => {
  const [hideLoader, setHideLoader] = useState(false);
  const [edit, setEdit] = useState(false);
  const isReady = reviewsOptionsStore.instanceLoadable.getLoadStore;
  const [formData, setFormData] = useState(
    new Map<string, string>([
      ["senderAddress", ""],
      ["senderPassword", ""],
      ["telegramBotToken", ""],
      ["telegramChatId", ""],
    ]),
  );

  useEffect(() => {
    reviewsOptionsStore.instanceLoadable.initReaction();
    return () => {
      reviewsOptionsStore.instanceLoadable.destroy();
    };
  }, []);

  useEffect(() => {
    initAlsoClear();
  }, [reviewsOptionsStore.senderAddress]);

  const initAlsoClear = () => {
    setFormData((prev) => {
      prev.set("senderAddress", reviewsOptionsStore.senderAddress);
      prev.set("senderPassword", reviewsOptionsStore.senderPassword);
      prev.set("telegramBotToken", reviewsOptionsStore.telegramBotToken);
      prev.set("telegramChatId", reviewsOptionsStore.telegramChatId);
      return new Map(prev);
    });
  };

  return (
    <PagesBox>
      <PagesHeader>
        <div className="flex flex-row justify-between items-center w-full p-2">
          <span className="nth-font-4 text-[14px] text-[var(--global-default-color-text)]">
            Настройка отправки подтверждений
          </span>
        </div>
      </PagesHeader>
      {isReady && (
        <PagesBody>
          <div className="flex flex-col gap-2 items-start p-2 w-[576px] bg-white/7 border-1 border-white/5 rounded-md m-auto relative">
            {reviewsOptionsStore.waitData && <DefaultLoader elementIsReady={false} />}
            <div className={clsx(styles.buttonBox, "w-full flex justify-end")}>
              {edit ? (
                <TematicalColorButton onClick={() => setEdit(false)} icon={<IconCancel />}>
                  Отмена
                </TematicalColorButton>
              ) : (
                <TematicalColorButton onClick={() => setEdit(true)} icon={<IconEdit />}>
                  Редактировать
                </TematicalColorButton>
              )}
            </div>
            <DefaultReference
              style={{
                margin: "10px 0px",
                marginTop: "0px",
                width: "100%",
                backgroundColor: "var(--global-bg-color)",
              }}
            >
              При изменении данных вы должны быть на 100% уверены в том, что делаете.
            </DefaultReference>

            <div className="flex flex-row gap-2 items-center">
              <div className="flex flex-col gap-2 items-center bg-[var(--global-bg-color)] border-1 border-white/10 rounded-[8px] p-2">
                <span className="nth-font-4 text-[14px] text-[var(--global-default-color-text)]">
                  Настройка почты
                </span>
                <div className="flex flex-col gap-[2px] bg-[var(--global-bg-color)] border-1 border-white/10 rounded-[8px] p-2">
                  <h3 className="text-[12px] nth-font-1 text-[var(--global-color-link)]">
                    Адрес отправителя
                  </h3>
                  <InputAndLabelTextBox
                    idAndForHTML="senderAddress"
                    labelText="Адрес отправителя"
                    props={{
                      type: "text",
                      placeholder: "",
                      value: formData.get("senderAddress") || "",
                      style: { marginTop: "4px" },
                      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                        setFormData((prev) => {
                          prev.set("senderAddress", e.target.value);
                          return new Map(prev);
                        });
                      },
                    }}
                  />
                </div>

                <div className="flex flex-col gap-[2px] bg-[var(--global-bg-color)] border-1 border-white/10 rounded-[8px] p-2">
                  <h3 className="text-[12px] nth-font-1 text-[var(--global-color-link)]">
                    Пароль отправителя
                  </h3>
                  <InputAndLabelPasswordBox
                    idAndForHTML="senderPassword"
                    labelText="Пароль отправителя"
                    props={{
                      type: "text",
                      placeholder: "",
                      value: formData.get("senderPassword") || "",
                      style: { marginTop: "4px" },
                      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                        setFormData((prev) => {
                          prev.set("senderPassword", e.target.value);
                          return new Map(prev);
                        });
                      },
                    }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 items-center bg-[var(--global-bg-color)] border-1 border-white/10 rounded-[8px] p-2">
                <span className="nth-font-4 text-[14px] text-[var(--global-default-color-text)]">
                  Telegram
                </span>
                <div className="flex flex-col gap-[2px] bg-[var(--global-bg-color)] border-1 border-white/10 rounded-[8px] p-2">
                  <h3 className="text-[12px] nth-font-1 text-[var(--global-color-link)]">
                    Телеграм бот токен
                  </h3>
                  <InputAndLabelPasswordBox
                    idAndForHTML="token"
                    labelText="Токен бота"
                    props={{
                      type: "text",
                      placeholder: "",
                      value: formData.get("telegramBotToken") || "",
                      style: { marginTop: "4px" },
                      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                        setFormData((prev) => {
                          prev.set("telegramBotToken", e.target.value);
                          return new Map(prev);
                        });
                      },
                    }}
                  />
                </div>
                <div className="flex flex-col gap-[2px] bg-[var(--global-bg-color)] border-1 border-white/10 rounded-[8px] p-2">
                  <h3 className="text-[12px] nth-font-1 text-[var(--global-color-link)]">
                    ID группы для сообщений
                  </h3>
                  <InputAndLabelPasswordBox
                    idAndForHTML="chatId"
                    labelText="ID группы для сообщений"
                    props={{
                      type: "text",
                      placeholder: "",
                      value: formData.get("telegramChatId") || "",
                      style: { marginTop: "4px" },
                      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                        setFormData((prev) => {
                          prev.set("telegramChatId", e.target.value);
                          return new Map(prev);
                        });
                      },
                    }}
                  />
                </div>
              </div>
            </div>
            {edit && (
              <div
                className={clsx(`flex flex-row gap-2 items-center my-2 justify-end w-full`, styles.buttonBox)}
              >
                <SaveButton
                  onClick={() => {
                    reviewsOptionsStore.setOptions({
                      senderAddress: formData.get("senderAddress") || "",
                      senderPassword: formData.get("senderPassword") || "",
                      telegramBotToken: formData.get("telegramBotToken") || "",
                      telegramChatId: formData.get("telegramChatId") || "",
                    });
                    setEdit(false);
                  }}
                >
                  Сохранить
                </SaveButton>
                <TematicalColorButton onClick={() => initAlsoClear()}>
                  Вернуть исходные данные
                </TematicalColorButton>
              </div>
            )}
          </div>
        </PagesBody>
      )}
      {!hideLoader && (
        <DefaultLoader elementIsReady={isReady} callBackEndAnimation={() => setHideLoader(true)} />
      )}
    </PagesBox>
  );
});
