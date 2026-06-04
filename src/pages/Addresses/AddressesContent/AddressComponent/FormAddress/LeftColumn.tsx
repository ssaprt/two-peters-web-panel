import { observer } from "mobx-react-lite";
import styleses from "./FormAddress.module.css";
import styles from "@/pages/Fairs/FormFair/FormFair/FormFair.module.css";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { InputAndLabelTextBox } from "@/components/input/InputAndLabelTextBox/InputAndLabelTextBox";
import { useFormContext, useWatch } from "react-hook-form";
import { geoCodeStore } from "@/stores/GEO/GeoCodeStore";
import { normalizePhone } from "@/utils/phoneNormalize";
import { Accept } from "@/components/checkboxes/accept/Accept";
import { useEffect } from "react";
import { DefaultScrollBar } from "@/components/scrollbar/DefaultScrollBar/DefaultScrollBar";

export const LeftColumn = observer(() => {
  const { register, setValue, clearErrors } = useFormContext();
  const togglerNeedsPhone = useWatch({ name: "toggler_needs_phone" });
  const id = useWatch({ name: "id" });

  useEffect(() => {
    if (!geoCodeStore.selected) return;

    setValue("city", geoCodeStore.selected.name, {
      shouldValidate: true,
    });
    setValue("current_select_city", true);
    setValue("timezone", geoCodeStore.selected.timezone);
    clearErrors("city");

    geoCodeStore.clear();
  }, [geoCodeStore.selected, setValue, clearErrors]);

  return (
    <div className={styles.left}>
      <div className={styleses.scrollLeft}>
        <span className={styleses.generalTitle}>Основные данные</span>
        <div className={styles.section}>
          <span>Название объекта</span>
          <DefaultReference>
            Не обязательно, но если указывать - видно отдельно название магазина
          </DefaultReference>
          <InputAndLabelTextBox
            idAndForHTML="name"
            labelText="Название объекта"
            props={{
              ...register("name"),
              type: "text",
              placeholder: "",
              style: { marginTop: "4px" },
            }}
          />
        </div>

        <div className={styles.section}>
          <span>Город</span>
          <DefaultReference title="Выберите город" style={{ marginBottom: "4px" }}>
            Начните ввод, чтобы выбрать город из списка
          </DefaultReference>
          <InputAndLabelTextBox
            idAndForHTML="city"
            labelText="Название города"
            props={{
              ...register("city", {
                required: "Выберите город",
                validate: (_, formValues) => formValues.current_select_city || "Выберите город из списка",
              }),
              type: "text",
              placeholder: "",
            }}
            debounce={{
              delay: 150,
              onDebounce: (value) => {
                setValue("current_select_city", false);
                geoCodeStore.searchResult(value);
              },
            }}
            searchResultBox={true}
          />
        </div>

        <div className={styles.section}>
          <span>Адрес</span>
          <DefaultReference>Улица, проспект, дом и т.д.</DefaultReference>
          <InputAndLabelTextBox
            idAndForHTML="address"
            labelText="Улица, дом...."
            props={{
              ...register("address", {
                required: "Введите адрес",
                minLength: {
                  value: 5,
                  message: "Адрес слишком короткий",
                },
              }),

              type: "text",
              placeholder: "",
              style: { marginTop: "4px" },
            }}
          />
        </div>

        <div className={styles.section}>
          <span>Тип адреса</span>
          <DefaultReference>Винодельня, Магазин, Склад и т.д.</DefaultReference>
          <InputAndLabelTextBox
            idAndForHTML="type_address"
            labelText="Тип адреса"
            props={{
              ...register("type_address", {
                required: "Введите тип адреса",
                minLength: {
                  value: 3,
                  message: "Минимум 3 символа",
                },
              }),
              type: "text",
              placeholder: "",
              style: { marginTop: "4px" },
            }}
          />
        </div>

        <div className={styles.section}>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            Номер телефона
            <Accept
              style={{
                activeColor: "var(--global-color-link)",
                defaultBorder: "rgba(255, 255, 255, .13)",
                activeBorder: "var(--global-color-link)",
              }}
              returnValue={(e) => {
                console.log(e);
                setValue("toggler_needs_phone", !e);
              }}
              id={id}
              checked={!togglerNeedsPhone}
              title="отсутствует"
            />
          </span>
          <InputAndLabelTextBox
            idAndForHTML="phone_address"
            labelText="Номер телефона"
            props={{
              ...register("phone_address", {
                required: togglerNeedsPhone ? "Введите номер телефона" : false,
                validate: (value) => {
                  if (!togglerNeedsPhone) return true;
                  const normalized = normalizePhone(value);
                  return (normalized && /^\+7\d{10}$/.test(normalized)) || "Некорректный номер телефона";
                },
              }),

              type: "text",
              placeholder: "",
              style: { marginTop: "4px" },
            }}
          />
        </div>
      </div>

      <DefaultScrollBar scrollBar={{ positionMode: "over" }} />
    </div>
  );
});
