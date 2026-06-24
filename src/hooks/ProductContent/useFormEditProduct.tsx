import { FormValues } from "@/pages/Wines/FormEditProduct/Form.inrerface";
import { editAndAddProductStore } from "@/stores/EditAndAddProductStore";
import { Product, productsUtils } from "@/stores/ProductsStore";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useImagePreview } from "../useImagePreview";

export const useFormEditProduct = (prod: Product | null) => {
  //eslint-disable-next-line
  const idRef = useRef<number>(Date.now());

  let product: FormValues | null = prod || null;
  if (product === null) {
    product = {
      id: idRef.current,
      parent_category: 1,
      active: 1,
      name_wine: "",
      description: "",
      type: "",
      sort: "",
      origin: null,
      spirt: "",
      seading: "",
      mass: null,
      price: null,
      buy: 1,
      sertificat: "",
      img: "",
    };
  }

  const methods = useForm<FormValues>({
    defaultValues: {
      id: product.id,
      parent_category: product.parent_category || 1,
      active: product.active,
      name_wine: product?.name_wine ?? "",
      description: product?.description ?? "",
      type: product?.type ?? "",
      sort: product?.sort ?? "",
      origin: product?.origin ?? null,
      spirt: product?.spirt ?? "",
      seading: product?.seading ?? "",
      mass: product?.mass ?? 750,
      price: product?.price ?? null,
      buy: product?.buy ?? 1,
      sertificat: product?.sertificat ?? "",
      img: product?.img ?? "",
      file_product: null,
      file_sertificate: null,
    },
    mode: "onSubmit",
  });

  // работа с файлами
  const {
    preview: productPreview,
    change: productChange,
    clear: productClear,
    file: productFile,
  } = useImagePreview();

  const { change: sertificateChange, file: sertificateFile } = useImagePreview();

  // синкаем файлы в форму
  useEffect(() => {
    methods.setValue("file_product", productFile);
  }, [productFile]);

  useEffect(() => {
    methods.setValue("file_sertificate", sertificateFile);
  }, [sertificateFile]);

  // очистка при размонтировании
  useEffect(() => {
    return () => {
      editAndAddProductStore.clear();
    };
  }, []);

  const onSubmit = (data: FormValues) => {
    if (prod === null) {
      //eslint-disable-next-line
      const { id, ...dataWithoutId } = data;

      editAndAddProductStore.setProduct(dataWithoutId as FormValues);

      productsUtils.setProduct(editAndAddProductStore, "add-product");
    } else {
      editAndAddProductStore.setProduct(data);
      productsUtils.setProduct(editAndAddProductStore, "edit-product");
    }
  };

  return {
    product,
    prod,
    onSubmit,
    methods,

    // файлы
    productPreview,
    productChange,
    productClear,
    sertificateChange,
    sertificateFile,
  };
};
