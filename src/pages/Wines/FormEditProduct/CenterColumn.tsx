import { EditButton } from "@/components/button/SaveEditCancel/EditButton";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { CategoriesStore, categoriesStore } from "@/stores/CategoriesStore";
import { observer } from "mobx-react-lite";
import { useFormContext, useWatch } from "react-hook-form";
import { FormValues } from "./Form.inrerface";
import styles from "./FormEditProduct.module.css";

interface CenterColumnProps {
  imageSrc: string;
  productChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  productPreview: string | null;
  product: FormValues;
  productClear: () => void;
}

export const CenterColumn = observer(
  ({ imageSrc, productChange, productPreview, product, productClear }: CenterColumnProps) => {
    const { control } = useFormContext<FormValues>();
    const watchName = useWatch({ control, name: "name_wine" });
    const watchCategory = useWatch({ control, name: "parent_category" });

    return (
      <div className={styles.centerColumn}>
        <div className={styles.imageSection}>
          <span style={{ width: "100%", margin: "auto" }} className={styles.descriptionHeader}>
            Изображение
          </span>
          <div className={styles.image}>
            <span>{watchName}</span>
            <DefaultObserveImage src_image={imageSrc} alt={product?.name_wine || ""} />
            <div className={styles.sub}>
              <DefaultObserveImage
                src_image={`${CategoriesStore.path}${watchCategory}/${
                  categoriesStore.getCategoryFromId(watchCategory)?.substrate
                }`}
              />
            </div>
          </div>

          {!productPreview ? (
            <>
              <label className={styles.label} htmlFor={`image-wine-${product?.id}`}>
                Заменить изображение
              </label>
              <input
                accept="image/png, image/webp image/jpeg"
                type="file"
                id={`image-wine-${product?.id}`}
                onChange={productChange}
                hidden
              />
            </>
          ) : (
            <EditButton
              style={{ marginTop: "10px", borderRadius: "4px", padding: "8px 12px" }}
              onClick={productClear}
            >
              Вернуть изначальное фото
            </EditButton>
          )}

          <DefaultReference
            title="ВНИМАНИЕ! Требование к изображению:"
            style={{
              width: "100%",
              margin: "4px 0px",
            }}
          >
            <p>1. Только формат .png, .jpg, .webp.</p>
            <p>2. Размер не должен превышать 50MB.</p>
            <p>
              3. Соотношение сторон =~ 1(ш) x 3,55(в). Это лучшее соотношение сторон для одинакового
              отображения бутылок.
            </p>
            <p>4. Обязательно прозрачный фон.</p>
            <p>
              5. Размеры должны быть относительно границ холста изображения, как на примере выше(пунктирная
              линия).
            </p>
          </DefaultReference>
        </div>
      </div>
    );
  },
);
