import { observer } from "mobx-react-lite";
import styles from "./FormEditProduct.module.css";
import { DefaultSwitch } from "@/components/switch/DefaultSwitch/DefaultSwitch";
import { InputAndLabelTextBox } from "@/components/input/InputAndLabelTextBox/InputAndLabelTextBox";
import { categoriesStore } from "@/stores/CategoriesStore";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { Product } from "@/stores/ProductsStore";
import { Select } from "@/components/select/Select/Select";
import { FormValues } from "./Form.inrerface";
import { useWatch, useFormContext } from "react-hook-form";
import { DefaultScrollBarScroll } from "@/components/scrollbar/DefaultScrollBarScroll/DefaultScrollBarScroll";

interface LeftColumnProps {
  product: FormValues;
  prod: Product | null;
}

export const LeftColumn = observer(({ product, prod }: LeftColumnProps) => {
  const { control, register, setValue } = useFormContext<FormValues>();

  const active = useWatch({ control, name: "active" });
  const buy = useWatch({ control, name: "buy" });

  return (
    <div className={styles.leftColumn}>
      <div className={styles.scrollLeftColumn}>
        <DefaultReference title="Информация">
          Если не заполнять поля, данные поля не будут видны посетителям при просмотре товара
        </DefaultReference>

        <div className={styles.sectionLeftColumn}>
          <span>Название</span>
          <InputAndLabelTextBox
            props={{
              ...register("name_wine", {
                required: "Введите название",
                minLength: {
                  value: 5,
                  message: "Название слишком короткое",
                },
              }),
              type: "text",
              placeholder: "",
            }}
            idAndForHTML="name_wine"
            labelText="Название"
          />
        </div>

        <DefaultReference title="Обложка категорий">
          Изменить обложку для разных категорий можно в разделе редактирования категорий
        </DefaultReference>

        <div className={styles.sectionLeftColumn}>
          <span>Категория</span>
          <Select
            style={{ width: "100%" }}
            listSelect={categoriesStore.categoriesMap}
            defaultValue={product?.parent_category || 1}
            valueBack={(value) => setValue("parent_category", Number(value))}
          />
        </div>

        <div className={styles.sectionLeftColumn}>
          <span>Тип \ Цвет (если вино)</span>
          <InputAndLabelTextBox
            props={{
              ...register("type"),
              type: "text",
              placeholder: "",
            }}
            idAndForHTML="type"
            labelText="Тип \ Цвет (если вино)"
          />
        </div>

        <div className={styles.sectionLeftColumn}>
          <span>Сорт (если вино)</span>
          <InputAndLabelTextBox
            props={{
              ...register("sort"),
              type: "text",
              placeholder: "",
            }}
            idAndForHTML="sort"
            labelText="Сорт (если вино)"
          />
        </div>

        <div className={styles.sectionLeftColumn}>
          <span>Содержание спирта (если содержит)</span>
          <InputAndLabelTextBox
            props={{
              ...register("spirt"),
              type: "text",
              placeholder: "",
            }}
            idAndForHTML="spirt"
            labelText="Содержание спирта (если содержит)"
          />
        </div>

        <div className={styles.sectionLeftColumn}>
          <span>Выдержка (если выдерживалось)</span>
          <InputAndLabelTextBox
            props={{
              ...register("seading"),
              type: "text",
              placeholder: "",
            }}
            idAndForHTML="seading"
            labelText="Выдержка (если выдерживалось)"
          />
        </div>

        <div className={styles.sectionLeftColumn}>
          <span>Объем (только цифры, в миллилитрах)</span>
          <InputAndLabelTextBox
            props={{
              ...register("mass", {
                required: "Объем указывается исключительно в цифрах",
                pattern: {
                  value: /^\d+$/,
                  message: "Только цифры",
                },
              }),
              type: "text",
              placeholder: "",
            }}
            idAndForHTML="mass"
            labelText="только цифры, в миллилитрах"
          />
        </div>

        <div className={styles.sectionLeftColumn}>
          <span>Цена (только цифры)</span>
          <InputAndLabelTextBox
            props={{
              ...register("price", {
                required: "Цена только в цифрах",
                pattern: {
                  value: /^\d+$/,
                  message: "Цена только в цифрах",
                },
                minLength: {
                  value: 2,
                  message: "Цена не может иметь меньше 2 символов",
                },
              }),
              type: "text",
              placeholder: "",
            }}
            idAndForHTML="price"
            labelText="Цена (только цифры)"
          />
        </div>

        <div className={styles.sectionLeftColumn}>
          <span>Год урожая (если уместно)</span>
          <InputAndLabelTextBox
            props={{
              ...register("origin", {
                required: false,
                pattern: {
                  value: /^\d+$/,
                  message: "Только цифры",
                },
              }),
              type: "text",
              placeholder: "",
            }}
            idAndForHTML="origin"
            labelText="Год урожая (если уместно)"
          />
        </div>
        {prod === null ? (
          <>
            <div className={`${styles.sectionLeftColumn} ${styles.switch}`}>
              <span>Отображать на сайте</span>
              <DefaultSwitch
                loading={false}
                returnValueFn={(value) => {
                  setValue("active", value ? 1 : 0);
                }}
                switchTriggerValue={active === 1}
              />
            </div>

            <div className={`${styles.sectionLeftColumn} ${styles.switch}`}>
              <span>Кнопка "купить" на сайте</span>
              <DefaultSwitch
                loading={false}
                returnValueFn={(value) => {
                  setValue("buy", value ? 1 : 0);
                }}
                switchTriggerValue={buy === 1}
              />
            </div>
          </>
        ) : null}
      </div>
      <DefaultScrollBarScroll />
    </div>
  );
});
