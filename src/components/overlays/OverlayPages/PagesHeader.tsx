import { InputAndLabelTextBox } from "@/components/input/InputAndLabelTextBox/InputAndLabelTextBox";
import styles from "./PagesBox.module.css";
import { observer } from "mobx-react-lite";
import { SearcherStore } from "@/stores/SearcherStore";
import AnySort from "@/components/sort/AnySort/AnySort";
import { CloseOutlined, SearchOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import { AnySortProps } from "@/types/AnySortTypes";

interface PagesHeaderProps {
  children: React.ReactNode | React.ReactNode[];
  //eslint-disable-next-line
  searcherStore?: SearcherStore<any>;
  //sort
  sort?: AnySortProps;
}

export const PagesHeader = observer(({ children, searcherStore, sort }: PagesHeaderProps) => {
  const [val, setVal] = useState<string>("");

  useEffect(() => {
    return () => {
      searcherStore?.setSearchValue("");
    };
  }, []);

  const searchHandler = () => searcherStore?.setSearchValue(val);
  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <div className={styles.defaultSearcher}>
          {searcherStore && (
            <InputAndLabelTextBox
              props={{
                value: val,
                placeholder: "",
                onChange: (e: React.ChangeEvent<HTMLInputElement>) => setVal(e.target.value),
                onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => {
                  if (e.code === "Enter") {
                    searchHandler();
                  }
                },
              }}
              idAndForHTML="search"
              labelText="Поиск..."
            />
          )}
          {val && (
            <CloseOutlined
              className={styles.closeIcon}
              onClick={() => {
                setVal("");
                searcherStore?.setSearchValue("");
              }}
            />
          )}
          {val && <SearchOutlined className={styles.searchIcon} onClick={searchHandler} />}
        </div>
        {sort && <AnySort {...sort} />}
      </div>

      {children}
    </div>
  );
});
