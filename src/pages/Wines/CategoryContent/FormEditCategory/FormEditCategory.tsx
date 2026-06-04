import { Category } from "@/stores/CategoriesStore";
import styles from "../Content/CategoryContent.module.css";
import { observer } from "mobx-react-lite";
import { useImagePreview } from "@/hooks/useImagePreview";
import { FullOverlayModalsControl } from "@/stores/FullOverlayModalsControl";
import { useFormEditCategory } from "@/hooks/Category/useFormEditCategory";
import { Header } from "./Header";
import { Cover } from "./Cover";
import { Substrate } from "./Substrate";

interface Props {
  category: Category;
  modalData: FullOverlayModalsControl;
}

export const FormEditCategory = observer(({ category }: Props) => {
  const {
    file: fileCover,
    preview: previewCover,
    clear: clearCover,
    change: changeCover,
  } = useImagePreview();
  const {
    file: fileSubstrate,
    preview: previewSubstrate,
    clear: clearSubstrate,
    change: changeSubstrate,
  } = useImagePreview();

  const { handleChangeCover, handleChangeSubstrate, finalPreview } = useFormEditCategory(
    category,
    clearCover,
    clearSubstrate,
    changeCover,
    changeSubstrate,
    fileCover,
    fileSubstrate,
    previewCover,
    previewSubstrate
  );

  return (
    <div
      className={`${styles.overlayCategory} ${styles.before}`}
      style={{
        width: "1100px",
        height: "auto",
        margin: "0px",
      }}
    >
      <Header category={category} />

      <div className={styles.coverAndSubstrate}>
        <Cover
          finalPreview={finalPreview}
          category={category}
          clearCover={clearCover}
          fileCover={fileCover}
          changeCover={changeCover}
          handleChangeCover={handleChangeCover}
        />
        <Substrate
          finalPreview={finalPreview}
          category={category}
          clearSubstrate={clearSubstrate}
          fileSubstrate={fileSubstrate}
          changeSubstrate={changeSubstrate}
          handleChangeSubstrate={handleChangeSubstrate}
        />
      </div>
    </div>
  );
});
