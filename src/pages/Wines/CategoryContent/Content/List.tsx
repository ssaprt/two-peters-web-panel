import styles from "./CategoryContent.module.css";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { CategoryItem } from "../Item/CategoryItem";
import { observer } from "mobx-react-lite";
import { categoriesContentState } from "@/stores/ComponentsState/CategoriesContentState";
import { categoriesSearcherStore } from "@/stores/SearcherStore";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";

export const List = observer(() => {
  const { filterList } = categoriesSearcherStore;

  return filterList.length > 0 ? (
    <div className={styles.list}>
      <h1>Список категорий</h1>
      <DefaultReference
        style={{ width: "auto", display: "block", margin: "auto 20px" }}
        title="Что будет, если активна всего 1 категория"
      >
        <span style={{ color: "var(--global-warning-color)" }}>
          Если активна всего 1 категория, то вместо страницы категорий будет отображаться сразу страница с
          продуктами единственной активной\существующей категории. ЭТО ВАЖНО ПОНИМАТЬ.
        </span>
      </DefaultReference>
      {filterList.map((category) => (
        <CategoryItem
          handleBackDelete={() => categoriesContentState.handleDeleteCategory(category)}
          handleBackEdit={() => categoriesContentState.handleEditCategory(category)}
          category={category}
          key={category.id}
        />
      ))}
    </div>
  ) : (
    <NotFound />
  );
});
