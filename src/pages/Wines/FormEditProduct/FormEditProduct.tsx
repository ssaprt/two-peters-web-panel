import { Product, ProductsStore } from "@/stores/ProductsStore";
import styles from "./FormEditProduct.module.css";
import { UsersPermissions } from "@/types/Permissions.interface";
import { FullOverlayModalsControl } from "@/stores/FullOverlayModalsControl";
import { useFormEditProduct } from "@/hooks/ProductContent/useFormEditProduct";
import { LeftColumn } from "./LeftColumn";
import { CenterColumn } from "./CenterColumn";
import { PreLastColumn } from "./PreLastColumn";
import { RightColumn } from "./RightColumn";
import { FormProvider } from "react-hook-form";
import { useOnErrorWithNotifications } from "@/hooks/Utils/useOnErrorWithNotifications";

interface FormEditProductProps {
  prod: Product | null;
  permissions: UsersPermissions;
  backAction: () => void;
  modalData: FullOverlayModalsControl;
}

export const FormEditProduct = ({ prod, permissions, backAction, modalData }: FormEditProductProps) => {
  //прячем в хук инициализацию приходящего продукта и установку формы
  const {
    productPreview,
    productChange,
    productClear,
    sertificateChange,
    sertificateFile,
    prod: isProd,
    product,
    onSubmit,
    methods,
  } = useFormEditProduct(prod);

  const onError = useOnErrorWithNotifications();

  const imageSrc = productPreview
    ? productPreview
    : product?.img
      ? //eslint-disable-next-line
        `${ProductsStore.path}${product.id}/${product.img}?v=${product.cashe || Date.now()}`
      : ProductsStore.defaultImage;

  return (
    <form onSubmit={methods.handleSubmit(onSubmit, onError)} className={styles.body}>
      <FormProvider {...methods}>
        <LeftColumn product={product} prod={isProd} />

        <CenterColumn
          imageSrc={imageSrc}
          productChange={productChange}
          productPreview={productPreview}
          product={product}
          productClear={productClear}
        />
        <PreLastColumn productId={product.id} awards={product.awards || []} />
        <RightColumn
          product={product}
          sertificateFile={sertificateFile}
          sertificateChange={sertificateChange}
          permissions={permissions}
          modalData={modalData}
          backAction={backAction}
        />
      </FormProvider>
    </form>
  );
};
