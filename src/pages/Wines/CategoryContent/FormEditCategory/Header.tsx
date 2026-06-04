import { InputAndLabelTextBox } from "@/components/input/InputAndLabelTextBox/InputAndLabelTextBox";
import styles from "../Content/CategoryContent.module.css";
import { observer } from "mobx-react-lite";
import { Category } from "@/stores/CategoriesStore";
import { formActionsCategoryStore } from "@/stores/FormActionsCategoryStore";
import { DefaultSwitch } from "@/components/switch/DefaultSwitch/DefaultSwitch";

interface HeaderProps {
  category: Category;
}

export const Header = observer(({ category }: HeaderProps) => {
  return (
    <div className={styles.header}>
      <div>
        <InputAndLabelTextBox
          props={{
            defaultValue: category.name,
            type: "text",
            onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
              formActionsCategoryStore.setAnyFields("name", e.target.value),
            placeholder: "",
          }}
          idAndForHTML="name"
          labelText="Название категории"
        />
        <span className={styles.spanSwitch}>Отображать категорию на сайте</span>
        <DefaultSwitch
          loading={false}
          switchTriggerValue={formActionsCategoryStore.active === 1}
          returnValueFn={(e) => {
            formActionsCategoryStore.setAnyFields("active", e ? 1 : 0);
          }}
        />
      </div>
    </div>
  );
});
